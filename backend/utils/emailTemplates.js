/**
 * emailTemplates.js
 * ─────────────────────────────────────────────────────────────────────────
 * All 9 premium HTML email templates for PixelMart.
 * Each function returns a { subject, html } object ready for sendEmail().
 *
 * Templates:
 *  1. welcome(name)                            — new user registration
 *  2. passwordReset(name, resetLink)           — password reset request
 *  3. orderConfirmation(buyer, order, items)   — buyer receives receipt
 *  4. saleMade(creator, asset, amount)         — creator sold an asset
 *  5. assetApproved(creator, asset)            — admin approved asset
 *  6. assetRejected(creator, asset, reason)    — admin rejected asset
 *  7. newAssetPending(asset, creator)          — admin notified of submission
 *  8. newsletterConfirm(email)                 — newsletter subscription
 *  9. accountDeleted(name)                     — account deletion notice
 */

// ── Shared layout wrapper ────────────────────────────────────────────────
const wrap = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>PixelMart</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Inter',Arial,sans-serif; background:#0a0a14; color:#e2e8f0; -webkit-font-smoothing:antialiased; }
    a { color:#a78bfa; text-decoration:none; }
    a:hover { text-decoration:underline; }
  </style>
</head>
<body style="background:#0a0a14; padding:40px 16px;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto;">

    <!-- Header -->
    <tr>
      <td style="background:linear-gradient(135deg,#8b5cf6,#06b6d4); padding:32px 40px; border-radius:20px 20px 0 0; text-align:center;">
        <h1 style="font-size:28px; font-weight:800; color:#fff; letter-spacing:-0.5px;">
          Pixel<span style="opacity:0.8;">Mart</span>
        </h1>
        <p style="color:rgba(255,255,255,0.7); font-size:13px; margin-top:4px; letter-spacing:1px; text-transform:uppercase; font-weight:600;">
          Digital Art &amp; Design Assets
        </p>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background:#12121e; padding:40px; border-left:1px solid #1e1e2e; border-right:1px solid #1e1e2e;">
        ${content}
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background:#0d0d1a; padding:24px 40px; border-radius:0 0 20px 20px; border:1px solid #1e1e2e; border-top:none; text-align:center;">
        <p style="color:#4b5563; font-size:12px; line-height:1.7;">
          You received this email because you have an account on
          <a href="https://pixelmart.io" style="color:#6d28d9;">PixelMart</a>.<br/>
          &copy; ${new Date().getFullYear()} PixelMart · All rights reserved.
        </p>
      </td>
    </tr>

  </table>
</body>
</html>
`

// ── Shared button component ──────────────────────────────────────────────
const btn = (text, href) =>
  `<a href="${href}" style="display:inline-block; background:linear-gradient(135deg,#8b5cf6,#06b6d4); color:#fff; font-weight:700; font-size:15px; padding:14px 36px; border-radius:12px; text-decoration:none; margin:24px 0; letter-spacing:0.3px;">${text}</a>`

// ── Shared divider ───────────────────────────────────────────────────────
const divider = `<hr style="border:none; border-top:1px solid #1e1e2e; margin:28px 0;" />`

// ── Shared stat box ──────────────────────────────────────────────────────
const statBox = (items) =>
  `<table width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0; border-radius:12px; overflow:hidden; border:1px solid #1e1e2e;">
    ${items.map(([label, value, color]) => `
    <tr>
      <td style="padding:14px 20px; font-size:13px; color:#9ca3af; background:#0d0d1a;">${label}</td>
      <td style="padding:14px 20px; font-size:14px; font-weight:700; color:${color || '#e2e8f0'}; background:#0d0d1a; text-align:right;">${value}</td>
    </tr>`).join('')}
  </table>`

// ─────────────────────────────────────────────────────────────────────────
// 1. WELCOME EMAIL — sent on registration
// ─────────────────────────────────────────────────────────────────────────
const welcome = (name) => ({
  subject: '🎨 Welcome to PixelMart — Your Creative Journey Starts Now',
  html: wrap(`
    <h2 style="font-size:24px; font-weight:800; color:#fff; margin-bottom:8px;">
      Welcome aboard, ${name}! 🚀
    </h2>
    <p style="color:#9ca3af; font-size:15px; line-height:1.7; margin-bottom:20px;">
      Your PixelMart account is ready. You now have access to thousands of premium
      digital assets crafted by the world's best designers and developers.
    </p>

    <div style="background:#0d0d1a; border:1px solid #1e1e2e; border-radius:14px; padding:24px; margin:24px 0;">
      <p style="color:#a78bfa; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:1px; margin-bottom:16px;">
        🌟 What you can do on PixelMart
      </p>
      <table width="100%">
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">🔍&nbsp; Browse 12,000+ premium design assets</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">⚡&nbsp; Instant download after purchase</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">💰&nbsp; Sell your designs — keep 80% revenue</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">🛡️&nbsp; Bank-grade secure checkout via Stripe</td></tr>
      </table>
    </div>

    <div style="text-align:center;">
      ${btn('Browse the Marketplace →', 'http://localhost:5173/browse')}
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:13px; text-align:center;">
      Questions? Reply to this email — we respond within 24 hours.
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 2. PASSWORD RESET EMAIL
// ─────────────────────────────────────────────────────────────────────────
const passwordReset = (name, resetLink) => ({
  subject: '🔐 Reset Your PixelMart Password',
  html: wrap(`
    <div style="text-align:center; margin-bottom:28px;">
      <div style="display:inline-block; background:rgba(139,92,246,0.1); border:1px solid rgba(139,92,246,0.3); border-radius:50%; width:64px; height:64px; line-height:64px; font-size:28px;">🔐</div>
    </div>

    <h2 style="font-size:22px; font-weight:800; color:#fff; text-align:center; margin-bottom:12px;">
      Password Reset Request
    </h2>
    <p style="color:#9ca3af; font-size:15px; line-height:1.7; text-align:center; margin-bottom:20px;">
      Hi <strong style="color:#e2e8f0;">${name}</strong>, we received a request to reset your PixelMart password.
      Click the button below — this link expires in <strong style="color:#fbbf24;">1 hour</strong>.
    </p>

    <div style="text-align:center;">
      ${btn('Reset My Password', resetLink)}
    </div>

    <div style="background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.2); border-radius:10px; padding:16px 20px; margin-top:12px;">
      <p style="color:#f87171; font-size:13px; font-weight:600; margin-bottom:4px;">⚠️ Didn't request this?</p>
      <p style="color:#9ca3af; font-size:13px; line-height:1.6;">
        Ignore this email. Your password will remain unchanged and the link will expire automatically.
      </p>
    </div>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 3. ORDER CONFIRMATION — sent to buyer after checkout
// ─────────────────────────────────────────────────────────────────────────
const orderConfirmation = (buyer, order) => {
  const itemRows = order.items.map(item =>
    `<tr>
      <td style="padding:12px 0; font-size:14px; color:#d1d5db; border-bottom:1px solid #1e1e2e;">${item.title}</td>
      <td style="padding:12px 0; font-size:14px; font-weight:700; color:#a78bfa; text-align:right; border-bottom:1px solid #1e1e2e;">$${item.price}</td>
    </tr>`
  ).join('')

  return {
    subject: `✅ Order Confirmed — Receipt #${order._id.toString().slice(-8).toUpperCase()}`,
    html: wrap(`
      <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:14px; padding:20px 24px; margin-bottom:28px; text-align:center;">
        <p style="font-size:28px; margin-bottom:8px;">🎉</p>
        <h2 style="font-size:22px; font-weight:800; color:#34d399; margin-bottom:4px;">Payment Successful!</h2>
        <p style="color:#9ca3af; font-size:14px;">Your assets are ready to download from your dashboard.</p>
      </div>

      <p style="color:#9ca3af; font-size:14px; margin-bottom:8px;">Hi <strong style="color:#e2e8f0;">${buyer.name}</strong>,</p>
      <p style="color:#9ca3af; font-size:14px; line-height:1.7; margin-bottom:24px;">
        Your PixelMart order has been confirmed. All purchased assets are now available in your library.
      </p>

      <!-- Order items -->
      <div style="background:#0d0d1a; border:1px solid #1e1e2e; border-radius:12px; padding:20px 24px; margin-bottom:20px;">
        <p style="color:#6d28d9; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:1px; margin-bottom:16px;">
          📦 Order #${order._id.toString().slice(-8).toUpperCase()}
        </p>
        <table width="100%" cellpadding="0" cellspacing="0">
          ${itemRows}
          <tr>
            <td style="padding:16px 0 0; font-size:15px; font-weight:700; color:#fff;">Total Paid</td>
            <td style="padding:16px 0 0; font-size:20px; font-weight:800; color:#8b5cf6; text-align:right;">$${order.total}</td>
          </tr>
        </table>
      </div>

      <div style="text-align:center;">
        ${btn('Download from My Library →', 'http://localhost:5173/dashboard?tab=purchases')}
      </div>

      ${divider}
      <p style="color:#6b7280; font-size:13px; text-align:center;">
        Order ID: ${order._id} &nbsp;·&nbsp; ${new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}
      </p>
    `),
  }
}

// ─────────────────────────────────────────────────────────────────────────
// 4. SALE MADE — sent to creator when their asset is purchased
// ─────────────────────────────────────────────────────────────────────────
const saleMade = (creator, assetTitle, salePrice) => ({
  subject: `💰 You just made a sale — ${assetTitle}`,
  html: wrap(`
    <div style="text-align:center; margin-bottom:28px;">
      <div style="display:inline-flex; align-items:center; justify-content:center; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:16px; padding:20px 32px; gap:12px;">
        <span style="font-size:36px;">🎉</span>
        <div style="text-align:left;">
          <p style="color:#34d399; font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:1px;">New Sale</p>
          <p style="color:#fff; font-size:28px; font-weight:800;">+$${(salePrice * 0.8).toFixed(2)}</p>
          <p style="color:#6b7280; font-size:12px;">80% creator share</p>
        </div>
      </div>
    </div>

    <p style="color:#9ca3af; font-size:15px; line-height:1.7;">
      Great news, <strong style="color:#e2e8f0;">${creator.name}</strong>!<br/>
      Your asset <strong style="color:#a78bfa;">"${assetTitle}"</strong> just sold on PixelMart.
    </p>

    ${statBox([
      ['Asset',       assetTitle,                     '#e2e8f0'],
      ['Sale Price',  `$${salePrice}`,                '#e2e8f0'],
      ['Your Earnings (80%)', `$${(salePrice * 0.8).toFixed(2)}`, '#34d399'],
      ['Platform Fee (20%)',  `$${(salePrice * 0.2).toFixed(2)}`, '#6b7280'],
    ])}

    <div style="text-align:center;">
      ${btn('View My Earnings →', 'http://localhost:5173/seller?tab=earnings')}
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:13px; text-align:center;">
      Earnings are accumulated and available for withdrawal weekly.
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 5. ASSET APPROVED — admin approved the creator's asset
// ─────────────────────────────────────────────────────────────────────────
const assetApproved = (creator, asset) => ({
  subject: `✅ Your asset "${asset.title}" is now LIVE on PixelMart`,
  html: wrap(`
    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:14px; padding:24px; text-align:center; margin-bottom:28px;">
      <p style="font-size:36px; margin-bottom:8px;">🚀</p>
      <h2 style="font-size:22px; font-weight:800; color:#34d399; margin-bottom:4px;">Your Asset is Live!</h2>
      <p style="color:#9ca3af; font-size:14px;">It's now visible to thousands of buyers on the marketplace.</p>
    </div>

    <p style="color:#9ca3af; font-size:15px; line-height:1.7; margin-bottom:20px;">
      Hi <strong style="color:#e2e8f0;">${creator.name}</strong>, great news!<br/><br/>
      Our moderation team has reviewed and <strong style="color:#34d399;">approved</strong> your submission.
      Your asset is now publicly listed on PixelMart and ready to generate sales.
    </p>

    ${statBox([
      ['Asset Title',    asset.title,                   '#e2e8f0'],
      ['Category',       asset.category,                '#22d3ee'],
      ['Listed Price',   `$${asset.price}`,             '#a78bfa'],
      ['Your Earnings',  `$${(asset.price * 0.8).toFixed(2)} per sale`, '#34d399'],
    ])}

    <div style="text-align:center;">
      ${btn('View My Listing →', 'http://localhost:5173/seller?tab=assets')}
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:13px; text-align:center;">
      Share your listing to maximize reach. Every sale earns you 80% revenue.
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 6. ASSET REJECTED — admin rejected the creator's asset
// ─────────────────────────────────────────────────────────────────────────
const assetRejected = (creator, asset, reason = 'Did not meet quality guidelines') => ({
  subject: `❌ Action Required — "${asset.title}" needs updates`,
  html: wrap(`
    <div style="background:rgba(239,68,68,0.07); border:1px solid rgba(239,68,68,0.2); border-radius:14px; padding:24px; text-align:center; margin-bottom:28px;">
      <p style="font-size:36px; margin-bottom:8px;">🔍</p>
      <h2 style="font-size:22px; font-weight:800; color:#f87171; margin-bottom:4px;">Review Required</h2>
      <p style="color:#9ca3af; font-size:14px;">Your asset needs some updates before it can go live.</p>
    </div>

    <p style="color:#9ca3af; font-size:15px; line-height:1.7; margin-bottom:20px;">
      Hi <strong style="color:#e2e8f0;">${creator.name}</strong>,<br/><br/>
      After reviewing <strong style="color:#a78bfa;">"${asset.title}"</strong>, our team has
      flagged it for the following reason:
    </p>

    <div style="background:#0d0d1a; border-left:4px solid #ef4444; border-radius:0 12px 12px 0; padding:18px 20px; margin:20px 0;">
      <p style="color:#f87171; font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">Reason for Review</p>
      <p style="color:#d1d5db; font-size:14px; line-height:1.6;">${reason}</p>
    </div>

    <p style="color:#9ca3af; font-size:14px; line-height:1.7; margin-bottom:20px;">
      Please update your asset and resubmit it for review. We're happy to help — reply to this email if you have questions.
    </p>

    <div style="text-align:center;">
      ${btn('Update & Resubmit →', 'http://localhost:5173/seller?tab=upload')}
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:13px; text-align:center;">
      Need help? Reply to this email and our creator support team will assist you.
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 7. NEW ASSET PENDING — sent to admin when creator submits
// ─────────────────────────────────────────────────────────────────────────
const newAssetPending = (asset, creator) => ({
  subject: `🔔 New Asset Pending Review — "${asset.title}"`,
  html: wrap(`
    <h2 style="font-size:22px; font-weight:800; color:#fff; margin-bottom:16px;">
      📋 New Submission for Moderation
    </h2>
    <p style="color:#9ca3af; font-size:15px; line-height:1.7; margin-bottom:20px;">
      A creator has submitted a new asset for marketplace approval. Please review it in the Admin Panel.
    </p>

    ${statBox([
      ['Asset Title',    asset.title,     '#e2e8f0'],
      ['Category',       asset.category,  '#22d3ee'],
      ['Price',          `$${asset.price}`,'#a78bfa'],
      ['Creator Name',   creator.name,    '#e2e8f0'],
      ['Creator Email',  creator.email,   '#9ca3af'],
      ['Submitted At',   new Date().toLocaleString(), '#6b7280'],
    ])}

    <div style="text-align:center;">
      ${btn('Review in Admin Panel →', 'http://localhost:5173/admin')}
    </div>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 8. NEWSLETTER CONFIRMATION — user subscribed from Home page
// ─────────────────────────────────────────────────────────────────────────
const newsletterConfirm = (email) => ({
  subject: '📬 You\'re subscribed to PixelMart Weekly',
  html: wrap(`
    <div style="text-align:center; margin-bottom:28px;">
      <p style="font-size:48px; margin-bottom:12px;">📬</p>
      <h2 style="font-size:24px; font-weight:800; color:#fff; margin-bottom:8px;">You're In!</h2>
      <p style="color:#9ca3af; font-size:15px;">
        <strong style="color:#a78bfa;">${email}</strong> has been added to our weekly newsletter.
      </p>
    </div>

    <div style="background:#0d0d1a; border:1px solid #1e1e2e; border-radius:12px; padding:24px; margin:24px 0;">
      <p style="color:#6d28d9; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:1px; margin-bottom:16px;">
        What to expect every week
      </p>
      <table width="100%">
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">🆕&nbsp; New premium asset drops every Monday</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">💡&nbsp; Design tips from top creators</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">🎁&nbsp; Exclusive subscriber discounts</td></tr>
        <tr><td style="padding:8px 0; font-size:14px; color:#d1d5db;">📊&nbsp; Marketplace trends & analytics</td></tr>
      </table>
    </div>

    <div style="text-align:center;">
      ${btn('Explore the Marketplace →', 'http://localhost:5173/browse')}
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:12px; text-align:center;">
      Not for you? <a href="http://localhost:5173/unsubscribe" style="color:#6b7280;">Unsubscribe</a> at any time.
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
// 9. ACCOUNT DELETED — sent when admin deletes a user account
// ─────────────────────────────────────────────────────────────────────────
const accountDeleted = (name) => ({
  subject: '⚠️ Your PixelMart Account Has Been Closed',
  html: wrap(`
    <div style="background:rgba(239,68,68,0.07); border:1px solid rgba(239,68,68,0.2); border-radius:14px; padding:24px; text-align:center; margin-bottom:28px;">
      <p style="font-size:36px; margin-bottom:8px;">⚠️</p>
      <h2 style="font-size:22px; font-weight:800; color:#f87171; margin-bottom:4px;">Account Closed</h2>
    </div>

    <p style="color:#9ca3af; font-size:15px; line-height:1.7; margin-bottom:20px;">
      Hi <strong style="color:#e2e8f0;">${name}</strong>,<br/><br/>
      Your PixelMart account has been <strong style="color:#f87171;">permanently closed</strong> by our team.
      This action was taken due to a violation of our
      <a href="http://localhost:5173/terms" style="color:#a78bfa;">Terms of Service</a>.
    </p>

    <div style="background:#0d0d1a; border-left:4px solid #ef4444; border-radius:0 12px 12px 0; padding:18px 20px; margin:20px 0;">
      <p style="color:#d1d5db; font-size:14px; line-height:1.6;">
        All associated data, purchases, and assets have been removed from our platform.
        If you believe this was a mistake, please contact our support team within <strong>14 days</strong>.
      </p>
    </div>

    ${divider}
    <p style="color:#6b7280; font-size:13px; text-align:center;">
      To appeal this decision, email us at
      <a href="mailto:support@pixelmart.io" style="color:#6b7280;">support@pixelmart.io</a>
    </p>
  `),
})

// ─────────────────────────────────────────────────────────────────────────
module.exports = {
  welcome,
  passwordReset,
  orderConfirmation,
  saleMade,
  assetApproved,
  assetRejected,
  newAssetPending,
  newsletterConfirm,
  accountDeleted,
}
