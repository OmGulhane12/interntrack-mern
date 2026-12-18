import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import { getApplicationRepository } from '../src/models/application.js';

const uri = process.env.TEST_MONGODB_URI;
test('real MongoDB: create, read, update and delete using Mongoose', {
  skip: !uri ? 'Set TEST_MONGODB_URI to a dedicated test MongoDB server.' : false
}, async t => {
  // Every run creates a fresh uniquely named temporary database.
  const dbName = 'interntrack_test_' + randomUUID().replaceAll('-', '');
  const connection = mongoose.createConnection(uri, { dbName, serverSelectionTimeoutMS: 5000 });
  t.after(async () => { await connection.close(); });
  await connection.asPromise();
  const repository = getApplicationRepository(connection);
  try {
    const fields = {
      company: 'Test Company', role: 'Developer', type: 'Internship',
      status: 'Applied', appliedDate: '2026-12-18', followUpDate: '', notes: ''
    };
    const created = await repository.create(fields);
    const id = created._id.toString();
    assert.equal((await repository.list()).length, 1);
    assert.equal((await repository.get(id)).company, 'Test Company');
    assert.equal((await repository.update(id, { ...fields, status: 'Offer' })).status, 'Offer');
    await repository.remove(id);
    assert.equal(await repository.get(id), null);
    assert.equal((await repository.list()).length, 0);
  } finally {
    // Delete only this run's isolated test database, never the application database.
    await connection.dropDatabase();
  }
});
