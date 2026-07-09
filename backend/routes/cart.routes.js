const express = require('express')
const router  = express.Router()
const Cart    = require('../models/Cart')
const { protect } = require('../middleware/auth.middleware')

// GET /api/cart  — get user's cart
router.get('/', protect, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items', 'title price image emoji category color author')
  if (!cart) return res.json({ success: true, items: [], total: 0 })
  const total = cart.items.reduce((sum, a) => sum + a.price, 0)
  res.json({ success: true, items: cart.items, total })
})

// POST /api/cart/add  — add asset to cart
router.post('/add', protect, async (req, res) => {
  const { assetId } = req.body
  if (!assetId) return res.status(400).json({ message: 'assetId is required' })

  let cart = await Cart.findOne({ user: req.user._id })
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] })

  // Prevent duplicates
  if (!cart.items.map(String).includes(assetId)) {
    cart.items.push(assetId)
    await cart.save()
  }

  await cart.populate('items', 'title price image emoji category color')
  const total = cart.items.reduce((sum, a) => sum + a.price, 0)
  res.json({ success: true, items: cart.items, total })
})

// DELETE /api/cart/remove/:assetId  — remove one item
router.delete('/remove/:assetId', protect, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })
  if (!cart) return res.status(404).json({ message: 'Cart not found' })

  cart.items = cart.items.filter(id => id.toString() !== req.params.assetId)
  await cart.save()
  await cart.populate('items', 'title price image emoji category color')
  const total = cart.items.reduce((sum, a) => sum + a.price, 0)
  res.json({ success: true, items: cart.items, total })
})

// DELETE /api/cart/clear  — empty cart
router.delete('/clear', protect, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })
  if (cart) { cart.items = []; await cart.save() }
  res.json({ success: true, message: 'Cart cleared', items: [], total: 0 })
})

module.exports = router
