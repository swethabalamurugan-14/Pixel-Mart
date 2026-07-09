const express   = require('express')
const router    = express.Router()
const User      = require('../models/User')
const Order     = require('../models/Order')
const Wishlist  = require('../models/Wishlist')
const { protect } = require('../middleware/auth.middleware')

// GET /api/users/me/purchases  — replaces ASSETS.slice(0,4) in Dashboard.jsx
router.get('/me/purchases', protect, async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id, status: 'completed' })
    .populate('items.asset', 'title category price emoji image color author')
    .sort({ createdAt: -1 })
  // Flatten all purchased assets across all orders
  const purchased = orders.flatMap(o => o.items.map(i => i.asset).filter(Boolean))
  res.json({ success: true, purchases: purchased })
})

// GET /api/users/me/spending  — replaces hardcoded SPENDING_DATA chart in Dashboard.jsx
router.get('/me/spending', protect, async (req, res) => {
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  const orders = await Order.find({
    buyer: req.user._id,
    status: 'completed',
    createdAt: { $gte: sixMonthsAgo }
  })

  // Group by month name
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const grouped = {}
  orders.forEach(order => {
    const key = monthNames[new Date(order.createdAt).getMonth()]
    grouped[key] = (grouped[key] || 0) + order.total
  })

  const data = Object.entries(grouped).map(([name, spent]) => ({ name, spent }))
  res.json({ success: true, data })
})

// GET /api/users/me/wishlist
router.get('/me/wishlist', protect, async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id })
    .populate('assets', 'title category price emoji image color')
  res.json({ success: true, assets: wishlist ? wishlist.assets : [] })
})

// POST /api/users/me/wishlist/:assetId  — add to wishlist
router.post('/me/wishlist/:assetId', protect, async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id })
  if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, assets: [] })
  if (!wishlist.assets.map(String).includes(req.params.assetId)) {
    wishlist.assets.push(req.params.assetId)
    await wishlist.save()
  }
  res.json({ success: true, message: 'Added to wishlist' })
})

// DELETE /api/users/me/wishlist/:assetId  — remove from wishlist
router.delete('/me/wishlist/:assetId', protect, async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id })
  if (wishlist) {
    wishlist.assets = wishlist.assets.filter(id => id.toString() !== req.params.assetId)
    await wishlist.save()
  }
  res.json({ success: true, message: 'Removed from wishlist' })
})

// PATCH /api/users/me  — update profile name/bio
router.patch('/me', protect, async (req, res) => {
  const { name, bio, avatar } = req.body
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { ...(name && { name }), ...(bio !== undefined && { bio }), ...(avatar && { avatar }) },
    { new: true }
  )
  res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role, bio: user.bio, avatar: user.avatar } })
})

module.exports = router
