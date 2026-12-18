export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];
export const TYPES = ['Internship', 'Full-time', 'Part-time'];

function dateIsValid(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

// This application uses full replacement on PUT, so create and update use the same rules.
// A strict allowlist also prevents clients from choosing DB-only fields (such as _id).
export function validateApplication(input) {
  const fields = {};
  const errors = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { fields, errors: { body: 'Provide an application object.' } };
  }
  const readText = (key, max, required = false) => {
    const raw = input[key] ?? '';
    if (typeof raw !== 'string') {
      errors[key] = 'Enter text.';
      return '';
    }
    const value = raw.trim();
    if (required && !value) errors[key] = 'This field is required.';
    else if (value.length > max) errors[key] = `Maximum ${max} characters.`;
    return value;
  };
  fields.company = readText('company', 100, true);
  fields.role = readText('role', 100, true);
  fields.type = readText('type', 20, true);
  fields.status = readText('status', 20, true);
  fields.appliedDate = readText('appliedDate', 10, true);
  fields.followUpDate = readText('followUpDate', 10);
  fields.notes = readText('notes', 1000);

  if (!errors.type && !TYPES.includes(fields.type)) errors.type = 'Select a valid employment type.';
  if (!errors.status && !STATUSES.includes(fields.status)) errors.status = 'Select a valid status.';
  if (!errors.appliedDate && !dateIsValid(fields.appliedDate)) errors.appliedDate = 'Enter a valid date.';
  if (!errors.followUpDate && fields.followUpDate && !dateIsValid(fields.followUpDate)) {
    errors.followUpDate = 'Enter a valid date.';
  }
  if (!errors.appliedDate && !errors.followUpDate && fields.followUpDate &&
    fields.followUpDate < fields.appliedDate) {
    errors.followUpDate = 'Follow-up cannot be before the application date.';
  }
  return { fields, errors };
}
export const validId = id => /^[0-9a-f]{24}$/i.test(id);
