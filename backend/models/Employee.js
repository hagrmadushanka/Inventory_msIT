const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    first_name:  { type: String, required: true, trim: true },
    last_name:   { type: String, required: true, trim: true },
    department:  { type: String, required: true, trim: true },
    email:       { type: String, required: true, unique: true, trim: true },
    phone:       { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);