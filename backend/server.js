require('dotenv').config()
require('express-async-errors')

const express = require('express')
const cors    = require('cors')
const connectDB = require('./config/db')

// ── Route imports ──────────────────────────────────────────
const authRoutes       = require('./routes/auth.routes')
const assetRoutes      = require('./routes/assets.routes')
const userRoutes       = require('./routes/user.routes')
const cartRoutes       = require('./routes/cart.routes')
const orderRoutes      = require('./routes/orders.routes')
const sellerRoutes     = require('./routes/seller.routes')
const adminRoutes      = require('./routes/admin.routes')
const paymentRoutes    = require('./routes/payment.routes')
const uploadRoutes     = require('./routes/upload.routes')
const passwordRoutes   = require('./routes/password.routes')
const newsletterRoutes = require('./routes/newsletter.routes')

// ── Middleware ─────────────────────────────────────────────
const errorHandler = require('./middleware/error.middleware')

const app = express()

// ── Connect to MongoDB ─────────────────────────────────────
connectDB()

// ── Global middleware ──────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ── Health check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PixelMart API is running 🚀', time: new Date().toISOString() })
})

// ── Route mounting ─────────────────────────────────────────
app.use('/api/auth',       authRoutes)
app.use('/api/auth',       passwordRoutes)   // /forgot-password, /reset-password
app.use('/api/assets',     assetRoutes)
app.use('/api/users',      userRoutes)
app.use('/api/cart',       cartRoutes)
app.use('/api/orders',     orderRoutes)
app.use('/api/seller',     sellerRoutes)
app.use('/api/admin',      adminRoutes)
app.use('/api/payment',    paymentRoutes)
app.use('/api/upload',     uploadRoutes)
app.use('/api/newsletter', newsletterRoutes)

// ── 404 handler ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
})

// ── Global error handler ───────────────────────────────────
app.use(errorHandler)

// ── Start server ───────────────────────────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`\n🚀 PixelMart API running on http://localhost:${PORT}`)
  console.log(`📡 MongoDB: ${process.env.MONGO_URI}`)
  console.log(`🌐 CORS allowed from: ${process.env.CLIENT_URL}\n`)
})
