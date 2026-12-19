const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    product_id:       { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    product_name:     { type: String, required: true },
    quantity_ordered: { type: Number, required: true, min: 1 },
    order_date:       { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Received'],
      default: 'Pending',
    },
    supplier: { type: String, default: '' },
    notes:    { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);