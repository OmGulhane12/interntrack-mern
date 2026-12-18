import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';
import { randomBytes } from 'node:crypto';

const valid = {
  company: 'Demo Company', role: 'Software Intern', type: 'Internship',
  status: 'Applied', appliedDate: '2026-12-18', followUpDate: '2026-12-20', notes: 'Demo'
};

function memoryRepository() {
  const items = new Map();
  return {
    list: async () => [...items.values()],
    get: async id => items.get(id),
    create: async fields => {
      const _id = randomBytes(12).toString('hex');
      const item = { _id, ...fields };
      items.set(_id, item);
      return item;
    },
    update: async (id, fields) => {
      if (!items.has(id)) return null;
      const item = { _id: id, ...fields };
      items.set(id, item);
      return item;
    },
    remove: async id => {
      const item = items.get(id);
      items.delete(id);
      return item;
    }
  };
}

async function withServer(t, repository = memoryRepository(), ready) {
  const server = createApp(repository, ready).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  return async (path, method = 'GET', body, raw = false) => {
    const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, {
      method, headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
      body: body === undefined ? undefined : raw ? body : JSON.stringify(body)
    });
    return { status: response.status, body: response.status === 204 ? null : await response.json() };
  };
}

test('CRUD lifecycle returns the expected status and saved fields', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  assert.deepEqual(await send(path), { status: 200, body: [] });
  const created = await send(path, 'POST', valid);
  assert.equal(created.status, 201);
  const id = created.body._id;
  assert.equal(created.body.company, valid.company);
  assert.equal((await send(path)).body.length, 1);
  assert.equal((await send(path + '/' + id)).body.status, 'Applied');
  const updated = await send(path + '/' + id, 'PUT', { ...valid, status: 'Interview' });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.status, 'Interview');
  assert.equal((await send(path + '/' + id, 'DELETE')).status, 204);
  assert.equal((await send(path + '/' + id)).status, 404);
  assert.deepEqual((await send(path)).body, []);
});
test('validation prevents invalid data and malformed JSON', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  const missing = await send(path, 'POST', { ...valid, role: '' });
  assert.equal(missing.status, 400);
  assert.ok(missing.body.errors.role);
  assert.equal((await send(path, 'POST', '{bad', true)).status, 400);
  assert.equal((await send(path, 'POST', { ...valid, notes: 'a'.repeat(40000) })).status, 413);
  assert.deepEqual((await send(path)).body, []);
});
test('invalid and missing record IDs, plus unknown routes', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  const missing = '0123456789abcdef01234567';
  assert.equal((await send(path + '/bad')).status, 400);
  assert.equal((await send(path + '/' + missing)).status, 404);
  assert.equal((await send(path + '/' + missing, 'PUT', valid)).status, 404);
  assert.equal((await send(path + '/' + missing, 'DELETE')).status, 404);
  assert.equal((await send('/api/missing')).status, 404);
});
test('health and application routes reflect unavailable database', async t => {
  const send = await withServer(t, memoryRepository(), () => false);
  assert.equal((await send('/api/health')).status, 503);
  assert.equal((await send('/api/applications')).status, 503);
});
test('health succeeds when repository is ready', async t => {
  const send = await withServer(t);
  assert.deepEqual(await send('/api/health'), { status: 200, body: { status: 'ok' } });
});
test('rejects POST with invalid non-leap-year date', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  const response = await send(path, 'POST', { ...valid, appliedDate: '2023-02-29' });
  assert.equal(response.status, 400);
  assert.ok(response.body.errors.appliedDate);
});
test('accepts POST with same-day follow-up date', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  const response = await send(path, 'POST', { ...valid, followUpDate: '2026-12-18' });
  assert.equal(response.status, 201);
});
test('rejects POST with array in string field', async t => {
  const send = await withServer(t);
  const path = '/api/applications';
  const response = await send(path, 'POST', { ...valid, role: ['array', 'value'] });
  assert.equal(response.status, 400);
  assert.ok(response.body.errors.role);
});
