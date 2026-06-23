const express = require('express')
const {
  getPartners,
  createPartner,
  updatePartner,
  deletePartner,
} = require('../controllers/partnerController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.route('/').get(getPartners).post(protect, createPartner)
router.route('/:id').put(protect, updatePartner).delete(protect, deletePartner)

module.exports = router
