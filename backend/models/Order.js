const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
  {
    buyer:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
        price: { type: Number },
        title: { type: String },   // snapshot at time of purchase
      }
    ],
    total:     { type: Number, required: true },
    status:    { type: String, enum: ['pending', 'completed', 'refunded'], default: 'pending' },
    paymentId: { type: String, default: '' },  // Stripe PaymentIntent ID (future)
  },
  { timestamps: true }
)

module.exports = mongoose.model('Order', orderSchema)
