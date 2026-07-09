const express = require('express')
const router  = express.Router()
const Asset   = require('../models/Asset')
const { protect }     = require('../middleware/auth.middleware')
const { requireRole } = require('../middleware/role.middleware')
const sendEmail           = require('../utils/sendEmail')
const { newAssetPending } = require('../utils/emailTemplates')


// GET /api/assets  — public, with search/filter/sort/pagination
router.get('/', async (req, res) => {
  const { search, category, sort, maxPrice, minRating, page = 1, limit = 20 } = req.query

  const query = { status: 'live' }

  if (category && category !== 'All') query.category = category
  if (maxPrice)  query.price  = { $lte: Number(maxPrice) }
  if (minRating) query.rating = { $gte: Number(minRating) }

  if (search) {
    query.$or = [
      { title:       { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags:        { $in: [new RegExp(search, 'i')] } },
    ]
  }

  let sortOption = {}
  switch (sort) {
    case 'Most Popular':      sortOption = { sales: -1 };  break
    case 'Price: Low → High': sortOption = { price:  1 };  break
    case 'Price: High → Low': sortOption = { price: -1 };  break
    case 'Top Rated':         sortOption = { rating: -1 }; break
    case 'Newest':            sortOption = { createdAt:-1 };break
    default:                  sortOption = { sales: -1 }   // Trending
  }

  const skip  = (Number(page) - 1) * Number(limit)
  const total = await Asset.countDocuments(query)
  const assets = await Asset.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit))
    .populate('author', 'name avatar')

  res.json({ success: true, total, page: Number(page), assets })
})

// GET /api/assets/featured  — for Home page
router.get('/featured', async (req, res) => {
  const assets = await Asset.find({ status: 'live' })
    .sort({ sales: -1 })
    .limit(6)
    .populate('author', 'name')
  res.json({ success: true, assets })
})

// GET /api/assets/:id
router.get('/:id', async (req, res) => {
  const asset = await Asset.findById(req.params.id).populate('author', 'name avatar')
  if (!asset) return res.status(404).json({ message: 'Asset not found' })
  res.json({ success: true, asset })
})

// POST /api/assets  — creator only
router.post('/', protect, requireRole('creator', 'both', 'admin'), async (req, res) => {
  const { title, description, category, price, image, tags, version, emoji, color, badge } = req.body
  const asset = await Asset.create({
    title, description, category, price, image: image || '',
    author: req.user._id, tags: tags || [], version: version || '1.0.0',
    emoji: emoji || '🎨', color: color || '#7c3aed,#06b6d4',
    badge: badge || null, status: 'pending',
  })

  // 📧 EMAIL 7 — Notify admin of new pending asset submission
  if (process.env.ADMIN_EMAIL) {
    const tpl = newAssetPending(asset, { name: req.user.name, email: req.user.email })
    sendEmail({ to: process.env.ADMIN_EMAIL, subject: tpl.subject, html: tpl.html })
  }

  res.status(201).json({ success: true, asset })
})


// PATCH /api/assets/:id  — creator/admin
router.patch('/:id', protect, async (req, res) => {
  const asset = await Asset.findById(req.params.id)
  if (!asset) return res.status(404).json({ message: 'Asset not found' })
  if (asset.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to edit this asset' })
  }
  Object.assign(asset, req.body)
  await asset.save()
  res.json({ success: true, asset })
})

// DELETE /api/assets/:id  — creator/admin
router.delete('/:id', protect, async (req, res) => {
  const asset = await Asset.findById(req.params.id)
  if (!asset) return res.status(404).json({ message: 'Asset not found' })
  if (asset.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to delete this asset' })
  }
  await asset.deleteOne()
  res.json({ success: true, message: 'Asset deleted' })
})

module.exports = router
