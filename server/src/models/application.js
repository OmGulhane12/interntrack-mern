import mongoose from 'mongoose';
import { STATUSES, TYPES } from '../utils/validation.js';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, maxlength: 100, trim: true },
  role: { type: String, required: true, maxlength: 100, trim: true },
  type: { type: String, required: true, enum: TYPES },
  status: { type: String, required: true, enum: STATUSES },
  appliedDate: { type: String, required: true },
  followUpDate: { type: String, default: '' },
  notes: { type: String, maxlength: 1000, default: '' }
}, { timestamps: true, versionKey: false });

export function getApplicationRepository(connection = mongoose.connection) {
  const Application = connection.models.Application ?? connection.model('Application', applicationSchema);
  return {
    list: () => Application.find().sort({ createdAt: -1 }).lean(),
    get: (id) => Application.findById(id).lean(),
    create: (fields) => Application.create(fields),
    update: (id, fields) => Application.findByIdAndUpdate(id, fields,
      { new: true, runValidators: true }).lean(),
    remove: (id) => Application.findByIdAndDelete(id).lean()
  };
}
