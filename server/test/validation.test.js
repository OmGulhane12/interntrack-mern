import test from 'node:test';
import assert from 'node:assert/strict';
import { validateApplication, validId } from '../src/utils/validation.js';

const valid = {
  company: ' Acme Labs ', role: 'Developer Intern', type: 'Internship',
  status: 'Applied', appliedDate: '2026-12-18', followUpDate: '2026-12-20', notes: ''
};

test('normalizes text and ignores unexpected fields', () => {
  const result = validateApplication({ ...valid, _id: 'not allowed' });
  assert.deepEqual(result.errors, {});
  assert.equal(result.fields.company, 'Acme Labs');
  assert.equal('_id' in result.fields, false);
});
test('rejects missing or incorrectly typed values', () => {
  const { errors } = validateApplication({ ...valid, company: ' ', role: 12, status: 'Unknown' });
  assert.ok(errors.company); assert.ok(errors.role); assert.ok(errors.status);
});
test('rejects impossible dates and a follow-up before application', () => {
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-02-30' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, followUpDate: '2026-12-17' }).errors.followUpDate);
});
test('enforces lengths and enumerated type', () => {
  const { errors } = validateApplication({ ...valid, type: 'Unknown', notes: 'a'.repeat(1001) });
  assert.ok(errors.type); assert.ok(errors.notes);
});
test('accepts missing optional fields and detects invalid bodies', () => {
  const { notes, followUpDate, ...base } = valid;
  assert.deepEqual(validateApplication(base).errors, {});
  assert.ok(validateApplication(null).errors.body);
});
test('checks hexadecimal MongoDB IDs', () => {
  assert.equal(validId('0123456789abcdef01234567'), true);
  assert.equal(validId('foo'), false);
});
