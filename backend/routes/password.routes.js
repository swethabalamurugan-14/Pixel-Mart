const express  = require('express')
const router   = express.Router()
const crypto   = require('crypto')
const User     = require('../models/User')
const sendEmail          = require('../utils/sendEmail')
const { passwordReset }  = require('../utils/emailTemplates')

/**
 * POST /api/auth/forgot-password
 * Generates a password reset token, saves its hash in the DB, and emails a link.
 */
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body
  if (!email) return res.status(400).json({ message: 'Email is required' })

  const user = await User.findOne({ email })
  // Always respond 200 to prevent email enumeration attacks
  if (!user) {
    return res.json({ success: true, message: 'If this email exists, a reset link has been sent.' })
  }

  // Generate a random reset token (URL-safe, 32 bytes)
  const rawToken    = crypto.randomBytes(32).toString('hex')
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex')

  // Save hashed token + expiry (1 hour) to user document
  user.resetPasswordToken   = hashedToken
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000  // 1 hour
  await user.save({ validateBeforeSave: false })

  const resetLink = `${process.env.CLIENT_URL}/reset-password?token=${rawToken}&email=${encodeURIComponent(email)}`

  // 📧 EMAIL 2 — Password reset link
  const tpl = passwordReset(user.name, resetLink)
  sendEmail({ to: user.email, subject: tpl.subject, html: tpl.html })

  res.json({ success: true, message: 'Password reset link sent to your email.' })
})

/**
 * POST /api/auth/reset-password
 * Validates the token and updates the password.
 */
router.post('/reset-password', async (req, res) => {
  const { token, email, password } = req.body
  if (!token || !email || !password) {
    return res.status(400).json({ message: 'Token, email, and new password are required' })
  }

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({
    email,
    resetPasswordToken:   hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  })

  if (!user) {
    return res.status(400).json({ message: 'Reset link is invalid or has expired.' })
  }

  user.password              = password     // pre-save hook in User model will hash it
  user.resetPasswordToken    = undefined
  user.resetPasswordExpires  = undefined
  await user.save()

  res.json({ success: true, message: 'Password has been reset. You can now log in.' })
})

module.exports = router
