const mongoose = require('mongoose')

const wishlistSchema = new mongoose.Schema(
  {
    user:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    assets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Asset' }],
  },
  { timestamps: true }
)

module.exports = mongoose.model('Wishlist', wishlistSchema)
