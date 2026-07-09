  const express = require('express')
  const router  = express.Router()
  const User    = require('../models/User')
  const Asset   = require('../models/Asset')
  const Order   = require('../models/Order')
  const { protect }     = require('../middleware/auth.middleware')
  const { requireRole } = require('../middleware/role.middleware')
  const sendEmail       = require('../utils/sendEmail')
  const { assetApproved, assetRejected, accountDeleted } = require('../utils/emailTemplates')

  const adminOnly = [protect, requireRole('admin')]

  // GET /api/admin/stats  — platform overview
  router.get('/stats', ...adminOnly, async (req, res) => {
    const [totalUsers, totalAssets, totalOrders] = await Promise.all([
      User.countDocuments(),
      Asset.countDocuments(),
      Order.countDocuments({ status: 'completed' }),
    ])
    const revenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ])
    res.json({ success: true, stats: {
      totalUsers, totalAssets, totalOrders,
      totalRevenue: revenue[0]?.total || 0
    }})
  })

  // GET /api/admin/users
  router.get('/users', ...adminOnly, async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 }).select('-password')
    res.json({ success: true, users })
  })

  // DELETE /api/admin/users/:id
  router.delete('/users/:id', ...adminOnly, async (req, res) => {
    const user = await User.findById(req.params.id).select('name email')
    if (user) {
      // 📧 EMAIL 9 — Account deleted notification
      const { accountDeleted: tplFn } = require('../utils/emailTemplates')
      const tpl = tplFn(user.name)
      sendEmail({ to: user.email, subject: tpl.subject, html: tpl.html })
      await User.findByIdAndDelete(req.params.id)
    }
    res.json({ success: true, message: 'User deleted' })
  })

  // GET /api/admin/assets/pending
  router.get('/assets/pending', ...adminOnly, async (req, res) => {
    const assets = await Asset.find({ status: 'pending' }).populate('author', 'name email')
    res.json({ success: true, assets })
  })

  // PATCH /api/admin/assets/:id/approve
  router.patch('/assets/:id/approve', ...adminOnly, async (req, res) => {
    const asset = await Asset.findByIdAndUpdate(
      req.params.id,
      { status: 'live' },
      { new: true }
    ).populate('author', 'name email')

    if (!asset) return res.status(404).json({ message: 'Asset not found' })

    // 📧 EMAIL 5 — Asset approved notification to creator
    if (asset.author?.email) {
      const tpl = assetApproved(asset.author, asset)
      sendEmail({ to: asset.author.email, subject: tpl.subject, html: tpl.html })
    }

    res.json({ success: true, asset })
  })

  // PATCH /api/admin/assets/:id/reject
  router.patch('/assets/:id/reject', ...adminOnly, async (req, res) => {
    const { reason } = req.body
    const asset = await Asset.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    ).populate('author', 'name email')

    if (!asset) return res.status(404).json({ message: 'Asset not found' })

    // 📧 EMAIL 6 — Asset rejected notification to creator
    if (asset.author?.email) {
      const tpl = assetRejected(asset.author, asset, reason)
      sendEmail({ to: asset.author.email, subject: tpl.subject, html: tpl.html })
    }

    res.json({ success: true, asset })
  })

  module.exports = router
