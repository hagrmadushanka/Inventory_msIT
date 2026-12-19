const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
    },
    product_name: { type: String, required: [true, 'Product name is required'], trim: true },
    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    total_quantity:     { type: Number, default: 0, min: 0 },
    available_quantity: { type: Number, default: 0, min: 0 },
    description:        { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);