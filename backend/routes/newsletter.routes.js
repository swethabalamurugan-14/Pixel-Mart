const express  = require('express')
const router   = express.Router()
const sendEmail          = require('../utils/sendEmail')
const { newsletterConfirm } = require('../utils/emailTemplates')

// Simple in-memory set for dev (replace with a DB model for production)
const subscribers = new Set()

/**
 * POST /api/newsletter/subscribe
 * Called by the Home page newsletter form.
 * Sends a confirmation email and stores the subscriber.
 */
router.post('/subscribe', async (req, res) => {
  const { email } = req.body
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please provide a valid email address.' })
  }

  if (subscribers.has(email)) {
    return res.json({ success: true, message: 'You are already subscribed!' })
  }

  subscribers.add(email)

  // 📧 EMAIL 8 — Newsletter confirmation
  const tpl = newsletterConfirm(email)
  sendEmail({ to: email, subject: tpl.subject, html: tpl.html })

  res.json({ success: true, message: 'Subscribed successfully! Check your inbox.' })
})

/**
 * GET /api/newsletter/unsubscribe
 * Removes subscriber (linked from email footer).
 */
router.get('/unsubscribe', (req, res) => {
  const { email } = req.query
  if (email) subscribers.delete(email)
  res.json({ success: true, message: 'Unsubscribed. You will no longer receive emails.' })
})

module.exports = router
