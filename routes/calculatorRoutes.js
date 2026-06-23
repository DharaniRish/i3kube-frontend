const express = require('express')
const {
  getCalculatorSettings,
  updateCalculatorSettings,
} = require('../controllers/calculatorController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.route('/').get(getCalculatorSettings).put(protect, updateCalculatorSettings)

module.exports = router
