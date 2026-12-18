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

test('accepts valid leap-year date', () => {
  const leapYear = { ...valid, appliedDate: '2024-02-29', followUpDate: '2024-02-29' };
  const result = validateApplication(leapYear);
  assert.deepEqual(result.errors, {});
});

test('rejects invalid non-leap-year date', () => {
  assert.ok(validateApplication({ ...valid, appliedDate: '2023-02-29' }).errors.appliedDate);
});

test('handles century leap and non-leap dates', () => {
  assert.ok(!validateApplication({ ...valid, appliedDate: '2000-02-29' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '1900-02-29' }).errors.appliedDate);
});

test('rejects 31st day in 30-day months', () => {
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-04-31' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-06-31' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-09-31' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-11-31' }).errors.appliedDate);
});

test('rejects malformed date formats', () => {
  assert.ok(validateApplication({ ...valid, appliedDate: '2026/12/18' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-1-1' }).errors.appliedDate);
  assert.ok(validateApplication({ ...valid, appliedDate: '2026-13-01' }).errors.appliedDate);
});

test('accepts same-day follow-up date', () => {
  const sameDay = { ...valid, appliedDate: '2026-12-18', followUpDate: '2026-12-18' };
  const result = validateApplication(sameDay);
  assert.deepEqual(result.errors, {});
});

test('rejects incorrectly typed inputs', () => {
  const { errors: e1 } = validateApplication({ ...valid, company: ['not', 'string'] });
  const { errors: e2 } = validateApplication({ ...valid, role: { foo: 'bar' } });
  const { errors: e3 } = validateApplication({ ...valid, type: 123 });
  const { errors: e4 } = validateApplication({ ...valid, status: null });
  assert.ok(e1.company); assert.ok(e2.role); assert.ok(e3.type); assert.ok(e4.status);
});

test('rejects missing required fields', () => {
  const { company, ...noCompany } = valid;
  const { role, ...noRole } = valid;
  const { type, ...noType } = valid;
  const { status, ...noStatus } = valid;
  assert.ok(validateApplication(noCompany).errors.company);
  assert.ok(validateApplication(noRole).errors.role);
  assert.ok(validateApplication(noType).errors.type);
  assert.ok(validateApplication(noStatus).errors.status);
});
