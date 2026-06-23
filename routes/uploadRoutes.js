const express = require('express')
const { uploadImage } = require('../controllers/uploadController')
const { protect } = require('../middlewares/authMiddleware')
const upload = require('../middlewares/uploadMiddleware')

const router = express.Router()

router.post('/', protect, upload.single('image'), uploadImage)

module.exports = router
