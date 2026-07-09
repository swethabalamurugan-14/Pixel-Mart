const multer = require('multer')

// Use memory storage so we can pipe to Cloudinary without writing to disk
const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  const allowedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  const allowedFiles  = ['application/zip', 'application/x-zip-compressed', 'application/x-rar-compressed', 'application/x-tar']

  if (allowedImages.includes(file.mimetype) || allowedFiles.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error(`File type ${file.mimetype} is not allowed`), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 200 * 1024 * 1024,  // 200 MB max (for ZIP files)
  },
})

module.exports = upload
