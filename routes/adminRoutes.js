const express = require('express')
const { loginAdmin, getAdminStats } = require('../controllers/adminController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.post('/login', loginAdmin)
router.get('/stats', protect, getAdminStats)

module.exports = router
