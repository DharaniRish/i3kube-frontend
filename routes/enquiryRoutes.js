const express = require('express')
const {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry,
} = require('../controllers/enquiryController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.route('/').post(createEnquiry).get(protect, getEnquiries)
router.route('/:id').put(protect, updateEnquiry).delete(protect, deleteEnquiry)

module.exports = router
