const express  = require('express')
const router   = express.Router()
const Order    = require('../models/Order')
const Asset    = require('../models/Asset')
const Cart     = require('../models/Cart')
const { protect } = require('../middleware/auth.middleware')

// GET /api/orders  — get current user's orders
router.get('/', protect, async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id })
    .sort({ createdAt: -1 })
    .populate('items.asset', 'title category emoji image')
  res.json({ success: true, orders })
})

// GET /api/orders/:id
router.get('/:id', protect, async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.asset')
  if (!order) return res.status(404).json({ message: 'Order not found' })
  if (order.buyer.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not authorized' })
  }
  res.json({ success: true, order })
})

// POST /api/orders  — create order after payment (from cart)
router.post('/', protect, async (req, res) => {
  const { paymentId } = req.body

  // Get the user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items')
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' })
  }

  const orderItems = cart.items.map(asset => ({
    asset: asset._id,
    price: asset.price,
    title: asset.title,
  }))
  const total = cart.items.reduce((sum, a) => sum + a.price, 0)

  const order = await Order.create({
    buyer: req.user._id,
    items: orderItems,
    total,
    status: 'completed',
    paymentId: paymentId || 'manual',
  })

  // Increment sales count on each asset
  for (const asset of cart.items) {
    await Asset.findByIdAndUpdate(asset._id, { $inc: { sales: 1 } })
  }

  // Clear cart after purchase
  cart.items = []
  await cart.save()

  res.status(201).json({ success: true, order })
})

module.exports = router
