const jwt = require('jsonwebtoken')

/**
 * generateToken — signs a JWT with user ID and role
 * @param {string} id   - MongoDB ObjectId
 * @param {string} role - user role
 * @returns {string} signed JWT token
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

module.exports = generateToken
