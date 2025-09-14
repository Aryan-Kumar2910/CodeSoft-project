const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// POST /api/orders - create order from cart
router.post('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || !cart.items.length) return res.status(400).json({ message: 'Cart is empty' });

    let total = 0;
    const orderItems = cart.items.map(i => {
      total += i.qty * i.price;
      return {
        product: i.product._id,
        qty: i.qty,
        price: i.price,
        title: i.title,
        image: i.image
      };
    });

    const order = new Order({
      user: req.user._id,
      items: orderItems,
      total,
      shippingAddress: req.body.shippingAddress || {}
    });
    await order.save();

    // reduce stock
    for (const it of cart.items) {
      await Product.findByIdAndUpdate(it.product._id, { $inc: { stock: -it.qty } });
    }

    // clear cart
    await Cart.findOneAndDelete({ user: req.user._id });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/orders - for user (or admin to list all)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.isAdmin) {
      const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
      return res.json(orders);
    }
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
