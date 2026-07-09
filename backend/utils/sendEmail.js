const nodemailer = require('nodemailer')

/**
 * sendEmail  — central email dispatch utility
 * ───────────────────────────────────────────
 * Falls back to Ethereal (catches mail in the console) when no
 * SMTP credentials are configured, so emails NEVER crash the server.
 *
 * @param {Object} opts
 * @param {string}  opts.to      — recipient address
 * @param {string}  opts.subject — email subject
 * @param {string}  opts.html    — full HTML body
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    let transporter

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // ── Real SMTP (Gmail / any provider) ──────────────────
      transporter = nodemailer.createTransport({
        host:   process.env.EMAIL_HOST   || 'smtp.gmail.com',
        port:   Number(process.env.EMAIL_PORT) || 587,
        secure: false,   // true for port 465
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,  // Gmail: use App Password, NOT account password
        },
      })
    } else {
      // ── Dev fallback: Ethereal (preview in console) ───────
      const testAccount = await nodemailer.createTestAccount()
      transporter = nodemailer.createTransport({
        host:   'smtp.ethereal.email',
        port:   587,
        secure: false,
        auth:   { user: testAccount.user, pass: testAccount.pass },
      })
    }

    const info = await transporter.sendMail({
      from:    process.env.EMAIL_FROM || '"PixelMart" <noreply@pixelmart.io>',
      to,
      subject,
      html,
    })

    if (!process.env.EMAIL_USER) {
      console.log(`📧 [DEV] Email preview URL: ${nodemailer.getTestMessageUrl(info)}`)
    } else {
      console.log(`📧 Email sent to ${to} — ID: ${info.messageId}`)
    }

    return info
  } catch (err) {
    // Log error but NEVER throw — email failure should not break the API response
    console.error(`📧 Email send failed to ${to}:`, err.message)
  }
}

module.exports = sendEmail
