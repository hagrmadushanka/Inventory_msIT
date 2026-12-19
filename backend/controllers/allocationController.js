const Allocation = require('../models/Allocation');
const Product    = require('../models/Product');

// GET all allocations
exports.getAllocations = async (req, res) => {
  try {
    const allocations = await Allocation.find()
      .populate('employee_id', 'first_name last_name department email')
      .populate('product_id', 'product_name sku')
      .sort({ createdAt: -1 });
    res.json(allocations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET allocations by employee
exports.getAllocationsByEmployee = async (req, res) => {
  try {
    const allocations = await Allocation.find({
      employee_id: req.params.employeeId,
      status: 'Active',
    })
      .populate('product_id', 'product_name sku')
      .populate('employee_id', 'first_name last_name department');
    res.json(allocations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create allocation (assign product to employee)
exports.createAllocation = async (req, res) => {
  try {
    const { product_id, quantity_allocated = 1 } = req.body;

    // Check stock
    const product = await Product.findById(product_id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.available_quantity < quantity_allocated) {
      return res.status(400).json({ message: `Not enough stock. Available: ${product.available_quantity}` });
    }

    // Reduce available stock
    product.available_quantity -= quantity_allocated;
    await product.save();

    const allocation = await Allocation.create(req.body);
    res.status(201).json(allocation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update allocation (e.g., mark as Returned)
exports.updateAllocation = async (req, res) => {
  try {
    const allocation = await Allocation.findById(req.params.id);
    if (!allocation) return res.status(404).json({ message: 'Allocation not found' });

    // If marking as Returned, restore available stock
    if (req.body.status === 'Returned' && allocation.status === 'Active') {
      const product = await Product.findById(allocation.product_id);
      if (product) {
        product.available_quantity += allocation.quantity_allocated;
        await product.save();
      }
      req.body.return_date = new Date();
    }

    const updated = await Allocation.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('employee_id', 'first_name last_name department email')
      .populate('product_id', 'product_name sku');
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE allocation
exports.deleteAllocation = async (req, res) => {
  try {
    const allocation = await Allocation.findById(req.params.id);
    if (!allocation) return res.status(404).json({ message: 'Allocation not found' });

    // Restore stock if still active
    if (allocation.status === 'Active') {
      const product = await Product.findById(allocation.product_id);
      if (product) {
        product.available_quantity += allocation.quantity_allocated;
        await product.save();
      }
    }

    await Allocation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Allocation deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};