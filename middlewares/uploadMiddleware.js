const multer = require('multer')

const fileFilter = (_request, file, callback) => {
  if (file.mimetype.startsWith('image/')) {
    callback(null, true)
    return
  }

  callback(new Error('Only image uploads are allowed'))
}

module.exports = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: Number(process.env.MAX_IMAGE_UPLOAD_SIZE || 5 * 1024 * 1024),
  },
})
