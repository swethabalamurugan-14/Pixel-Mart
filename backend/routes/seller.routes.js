const express = require('express')
const router  = express.Router()
const Asset   = require('../models/Asset')
const Order   = require('../models/Order')
const { protect } = require('../middleware/auth.middleware')
const { requireRole } = require('../middleware/role.middleware')

const creatorAccess = [protect, requireRole('creator', 'both', 'admin')]

// GET /api/seller/assets  — replaces myAssets = ASSETS.filter(...) in SellerDashboard.jsx
router.get('/assets', ...creatorAccess, async (req, res) => {
  const assets = await Asset.find({ author: req.user._id }).sort({ createdAt: -1 })
  res.json({ success: true, assets })
})

// GET /api/seller/stats  — replaces hardcoded stat cards in SellerDashboard.jsx
router.get('/stats', ...creatorAccess, async (req, res) => {
  const myAssets = await Asset.find({ author: req.user._id })
  const assetIds = myAssets.map(a => a._id)

  // Count total sales across all orders containing this seller's assets
  const orders = await Order.find({ 'items.asset': { $in: assetIds }, status: 'completed' })

  let totalRevenue = 0
  let totalSales   = 0
  orders.forEach(order => {
    order.items.forEach(item => {
      if (assetIds.map(String).includes(String(item.asset))) {
        totalRevenue += item.price
        totalSales++
      }
    })
  })

  const totalViews = myAssets.reduce((sum, a) => sum + (a.sales * 14), 0) // estimated

  res.json({
    success: true,
    stats: {
      activeAssets: myAssets.filter(a => a.status === 'live').length,
      totalAssets:  myAssets.length,
      totalRevenue,
      totalSales,
      totalViews,
      pendingBalance: (totalRevenue * 0.8).toFixed(2),  // 80% creator cut
    }
  })
})

// GET /api/seller/earnings  — replaces hardcoded EARNINGS_TREND in SellerDashboard.jsx
router.get('/earnings', ...creatorAccess, async (req, res) => {
  const myAssets = await Asset.find({ author: req.user._id })
  const assetIds = myAssets.map(a => a._id)

  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  const orders = await Order.find({
    'items.asset': { $in: assetIds },
    status: 'completed',
    createdAt: { $gte: sixMonthsAgo }
  })

  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const grouped = {}
  orders.forEach(order => {
    const key = monthNames[new Date(order.createdAt).getMonth()]
    if (!grouped[key]) grouped[key] = { month: key, amount: 0 }
    order.items.forEach(item => {
      if (assetIds.map(String).includes(String(item.asset))) {
        grouped[key].amount += item.price * 0.8  // 80% cut
      }
    })
  })

  const data = Object.values(grouped)
  res.json({ success: true, data })
})

module.exports = router
