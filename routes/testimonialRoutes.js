const express = require('express')
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require('../controllers/testimonialController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.route('/').get(getTestimonials).post(protect, createTestimonial)
router.route('/:id').put(protect, updateTestimonial).delete(protect, deleteTestimonial)

module.exports = router
