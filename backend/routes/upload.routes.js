const express    = require('express')
const router     = express.Router()
const cloudinary = require('../config/cloudinary')
const upload     = require('../middleware/upload.middleware')
const { protect } = require('../middleware/auth.middleware')
const { requireRole } = require('../middleware/role.middleware')

const streamUpload = (buffer, options) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err) reject(err)
      else resolve(result)
    })
    stream.end(buffer)
  })

// POST /api/upload/image  — creator uploads preview image
router.post(
  '/image',
  protect,
  requireRole('creator', 'both', 'admin'),
  upload.single('image'),
  async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No image file provided' })

    const result = await streamUpload(req.file.buffer, {
      folder:    'pixelmart/assets/images',
      resource_type: 'image',
      transformation: [{ width: 800, height: 500, crop: 'fill', quality: 'auto', fetch_format: 'auto' }],
    })

    res.json({
      success: true,
      url:     result.secure_url,
      publicId: result.public_id,
    })
  }
)

// POST /api/upload/file  — creator uploads .zip asset file
router.post(
  '/file',
  protect,
  requireRole('creator', 'both', 'admin'),
  upload.single('file'),
  async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No ZIP file provided' })

    const result = await streamUpload(req.file.buffer, {
      folder:        'pixelmart/assets/files',
      resource_type: 'raw',  // Cloudinary 'raw' for non-image files
      use_filename:  true,
      unique_filename: true,
    })

    res.json({
      success: true,
      url:     result.secure_url,
      publicId: result.public_id,
    })
  }
)

// POST /api/upload/avatar  — user updates profile picture
router.post(
  '/avatar',
  protect,
  upload.single('avatar'),
  async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No avatar file provided' })

    const result = await streamUpload(req.file.buffer, {
      folder:    `pixelmart/avatars/${req.user._id}`,
      resource_type: 'image',
      transformation: [{ width: 200, height: 200, crop: 'fill', gravity: 'face', quality: 'auto' }],
      overwrite: true,
    })

    res.json({
      success: true,
      url:     result.secure_url,
    })
  }
)

module.exports = router
