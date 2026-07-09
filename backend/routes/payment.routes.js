const express = require('express')
const router  = express.Router()
const { protect } = require('../middleware/auth.middleware')
const Cart    = require('../models/Cart')
const Order   = require('../models/Order')
const Asset   = require('../models/Asset')
const User    = require('../models/User')
const sendEmail        = require('../utils/sendEmail')
const { orderConfirmation, saleMade } = require('../utils/emailTemplates')

/**
 * Stripe is optional — if STRIPE_SECRET_KEY is set in .env, real Stripe is used.
 * If not set, a simulated payment is returned (dev mode).
 */
let stripe = null
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
}

// ─────────────────────────────────────────────────────────────
// POST /api/payment/create-intent
// Creates a Stripe PaymentIntent and returns client_secret
// Frontend passes this to stripe.confirmCardPayment()
// ─────────────────────────────────────────────────────────────
router.post('/create-intent', protect, async (req, res) => {
  // Get the user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items')
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' })
  }

  const totalCents = Math.round(cart.items.reduce((s, a) => s + a.price, 0) * 100)

  if (!stripe) {
    // ── Dev mode: simulate payment without Stripe keys ──
    return res.json({
      success: true,
      mode: 'simulated',
      clientSecret: `sim_${Date.now()}_secret_${Math.random().toString(36).slice(2)}`,
      amount: totalCents,
      currency: 'usd',
      message: 'Simulated payment intent (add STRIPE_SECRET_KEY to .env for real Stripe)',
    })
  }

  // ── Real Stripe PaymentIntent ──
  const intent = await stripe.paymentIntents.create({
    amount:   totalCents,
    currency: 'usd',
    automatic_payment_methods: { enabled: true },
    metadata: {
      userId:   req.user._id.toString(),
      userName: req.user.name,
      itemCount: cart.items.length,
    },
  })

  res.json({
    success: true,
    mode: 'stripe',
    clientSecret: intent.client_secret,
    amount: totalCents,
    currency: 'usd',
  })
})

// ─────────────────────────────────────────────────────────────
// POST /api/payment/confirm
// After payment (Stripe or simulated), creates the Order and clears cart
// Called by frontend after stripe.confirmCardPayment() succeeds
// ─────────────────────────────────────────────────────────────
router.post('/confirm', protect, async (req, res) => {
  const { paymentIntentId } = req.body

  const cart = await Cart.findOne({ user: req.user._id }).populate({
    path: 'items',
    populate: { path: 'author', select: 'name email' },
  })
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty — already checked out?' })
  }

  const orderItems = cart.items.map(asset => ({
    asset: asset._id,
    price: asset.price,
    title: asset.title,
  }))
  const total = cart.items.reduce((s, a) => s + a.price, 0)

  const order = await Order.create({
    buyer:     req.user._id,
    items:     orderItems,
    total,
    status:    'completed',
    paymentId: paymentIntentId || 'simulated',
  })

  // Increment sales on each asset + send sale notification to each creator
  for (const asset of cart.items) {
    await Asset.findByIdAndUpdate(asset._id, { $inc: { sales: 1 } })

    // 📧 EMAIL 4 — Sale notification to the creator (fire-and-forget)
    if (asset.author?.email) {
      const tpl = saleMade(asset.author, asset.title, asset.price)
      sendEmail({ to: asset.author.email, subject: tpl.subject, html: tpl.html })
    }
  }

  // Clear cart
  cart.items = []
  await cart.save()

  // 📧 EMAIL 3 — Order confirmation to the buyer (fire-and-forget)
  const buyer = await User.findById(req.user._id).select('name email')
  const tpl = orderConfirmation(buyer, { ...order.toObject(), items: orderItems })
  sendEmail({ to: buyer.email, subject: tpl.subject, html: tpl.html })

  res.json({ success: true, order })
})


// ─────────────────────────────────────────────────────────────
// POST /api/payment/webhook
// Stripe sends payment events here — set in Stripe Dashboard
// Use: stripe listen --forward-to localhost:5000/api/payment/webhook
// ─────────────────────────────────────────────────────────────
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  if (!stripe) return res.json({ received: true, note: 'Stripe not configured' })

  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    return res.status(400).json({ message: `Webhook signature error: ${err.message}` })
  }

  if (event.type === 'payment_intent.succeeded') {
    console.log(`✅ Payment succeeded: ${event.data.object.id}`)
    // Order is created by /confirm endpoint, but you could also handle it here
  }

  res.json({ received: true })
})

module.exports = router
