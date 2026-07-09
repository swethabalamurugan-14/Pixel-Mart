const User          = require('../models/User')
const generateToken = require('../utils/generateToken')
const sendEmail     = require('../utils/sendEmail')
const { welcome }   = require('../utils/emailTemplates')

// ─────────────────────────────────────────────────────────────
// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
// ─────────────────────────────────────────────────────────────
const register = async (req, res) => {
  const { name, email, password, role } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' })
  }

  // Check for existing account
  const exists = await User.findOne({ email })
  if (exists) {
    return res.status(400).json({ message: 'An account with this email already exists' })
  }

  // Validate role
  const allowedRoles = ['buyer', 'creator', 'both']
  const userRole = allowedRoles.includes(role) ? role : 'buyer'

  const user = await User.create({ name, email, password, role: userRole })

  const token = generateToken(user._id, user.role)

  // 📧 EMAIL 1 — Welcome email (fire-and-forget)
  const tpl = welcome(user.name)
  sendEmail({ to: user.email, subject: tpl.subject, html: tpl.html })

  res.status(201).json({
    success : true,
    message : 'Account created successfully',
    token,
    user: {
      id    : user._id,
      name  : user.name,
      email : user.email,
      role  : user.role,
      avatar: user.avatar,
    },
  })
}


// ─────────────────────────────────────────────────────────────
// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
// ─────────────────────────────────────────────────────────────
const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  // Find user and include password for comparison
  const user = await User.findOne({ email }).select('+password')
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const isMatch = await user.matchPassword(password)
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const token = generateToken(user._id, user.role)

  res.json({
    success : true,
    message : 'Login successful',
    token,
    user: {
      id    : user._id,
      name  : user.name,
      email : user.email,
      role  : user.role,
      avatar: user.avatar,
    },
  })
}

// ─────────────────────────────────────────────────────────────
// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Protected
// ─────────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id)
  res.json({
    success: true,
    user: {
      id    : user._id,
      name  : user.name,
      email : user.email,
      role  : user.role,
      avatar: user.avatar,
      bio   : user.bio,
      verified: user.verified,
      createdAt: user.createdAt,
    },
  })
}

// ─────────────────────────────────────────────────────────────
// @desc    Logout (client just deletes token — server is stateless)
// @route   POST /api/auth/logout
// @access  Protected
// ─────────────────────────────────────────────────────────────
const logout = async (req, res) => {
  res.json({ success: true, message: 'Logged out — delete your token on the client' })
}

module.exports = { register, login, getMe, logout }
