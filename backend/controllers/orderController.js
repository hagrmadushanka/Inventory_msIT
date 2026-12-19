const Order   = require('../models/Order');
const Product = require('../models/Product');
const PDFDocument = require('pdfkit');

// GET all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('product_id', 'product_name sku').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create order
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update order (e.g., mark Received → add to product stock)
exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // If marked Received, update product stock
    if (req.body.status === 'Received' && order.status !== 'Received') {
      if (order.product_id) {
        const product = await Product.findById(order.product_id);
        if (product) {
          product.total_quantity     += order.quantity_ordered;
          product.available_quantity += order.quantity_ordered;
          await product.save();
        }
      }
    }

    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('product_id', 'product_name sku');
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET PDF report of orders
exports.getOrderReport = async (req, res) => {
  try {
    const orders = await Order.find().populate('product_id', 'product_name sku').sort({ order_date: -1 });

    const doc = new PDFDocument({ margin: 40 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=order_report.pdf');
    doc.pipe(res);

    // Title
    doc.fontSize(20).font('Helvetica-Bold').text('IT Unit — Order Report', { align: 'center' });
    doc.fontSize(10).font('Helvetica').text(`Generated: ${new Date().toLocaleString()}`, { align: 'center' });
    doc.moveDown(1.5);

    // Table Header
    const col = { no: 40, product: 70, qty: 260, date: 320, status: 420, supplier: 490 };
    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('#',           col.no,       doc.y, { continued: true });
    doc.text('Product',     col.product,  doc.y, { continued: true });
    doc.text('Qty',         col.qty,      doc.y, { continued: true });
    doc.text('Order Date',  col.date,     doc.y, { continued: true });
    doc.text('Status',      col.status,   doc.y, { continued: true });
    doc.text('Supplier',    col.supplier, doc.y);
    doc.moveTo(40, doc.y + 4).lineTo(570, doc.y + 4).stroke();
    doc.moveDown(0.5);

    // Table Rows
    doc.font('Helvetica').fontSize(9);
    orders.forEach((order, i) => {
      const y = doc.y;
      doc.text(String(i + 1),                       col.no,      y, { continued: true });
      doc.text(order.product_name || 'N/A',          col.product, y, { continued: true });
      doc.text(String(order.quantity_ordered),        col.qty,     y, { continued: true });
      doc.text(new Date(order.order_date).toLocaleDateString(), col.date, y, { continued: true });
      doc.text(order.status,                          col.status,  y, { continued: true });
      doc.text(order.supplier || '—',                 col.supplier, y);
      doc.moveDown(0.4);
      if (doc.y > 720) doc.addPage();
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};