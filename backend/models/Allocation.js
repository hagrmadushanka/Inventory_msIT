const mongoose = require('mongoose');

const allocationSchema = new mongoose.Schema(
  {
    employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    quantity_allocated: { type: Number, default: 1, min: 1 },
    allocated_date:     { type: Date, default: Date.now },
    return_date:        { type: Date },
    status:             { type: String, enum: ['Active', 'Returned'], default: 'Active' },
    notes:              { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Allocation', allocationSchema);