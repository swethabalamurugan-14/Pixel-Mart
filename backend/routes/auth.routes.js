const express = require('express')
const router  = express.Router()
const { register, login, getMe, logout } = require('../controllers/auth.controller')
const { protect } = require('../middleware/auth.middleware')

// POST /api/auth/register
router.post('/register', register)

// POST /api/auth/login
router.post('/login', login)

// GET  /api/auth/me  (protected)
router.get('/me', protect, getMe)

// POST /api/auth/logout (protected)
router.post('/logout', protect, logout)

module.exports = router
