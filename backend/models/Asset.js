const mongoose = require('mongoose')

const assetSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category:    { type: String, enum: ['UI', 'Icons', 'Animation', 'Fonts', '3D', 'Templates'], required: true },
    price:       { type: Number, required: true, min: 0 },
    image:       { type: String, default: '' },         // preview image URL
    file:        { type: String, default: '' },         // .zip download URL (Cloudinary)
    author:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tags:        [{ type: String }],
    badge:       { type: String, default: null },       // Trending / Hot / New / Featured
    version:     { type: String, default: '1.0.0' },
    emoji:       { type: String, default: '🎨' },
    color:       { type: String, default: '#7c3aed,#06b6d4' },
    sales:       { type: Number, default: 0 },
    rating:      { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    status:      { type: String, enum: ['draft', 'pending', 'live', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
)

// Text search index
assetSchema.index({ title: 'text', description: 'text', tags: 'text' })

module.exports = mongoose.model('Asset', assetSchema)
