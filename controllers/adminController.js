const bcrypt = require('bcryptjs')
const asyncHandler = require('../utils/asyncHandler')
const generateToken = require('../utils/generateToken')
const AdminUser = require('../models/AdminUser')
const Enquiry = require('../models/Enquiry')
const Blog = require('../models/Blog')
const Partner = require('../models/Partner')
const Testimonial = require('../models/Testimonial')
const Service = require('../models/Service')

const loginAdmin = asyncHandler(async (request, response) => {
  const { email, password } = request.body

  if (!email || !password) {
    response.status(400)
    throw new Error('Email and password are required')
  }

  const admin = await AdminUser.findOne({ email: email.toLowerCase() })

  if (!admin) {
    response.status(401)
    throw new Error('Invalid credentials')
  }

  const passwordMatches = await bcrypt.compare(password, admin.password)

  if (!passwordMatches) {
    response.status(401)
    throw new Error('Invalid credentials')
  }

  response.json({
    _id: admin._id,
    name: admin.name,
    email: admin.email,
    token: generateToken(admin._id),
  })
})

const getAdminStats = asyncHandler(async (_request, response) => {
  const [
    totalEnquiries,
    contactedEnquiries,
    totalBlogs,
    totalPartners,
    totalTestimonials,
    totalServices,
  ] =
    await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'Contacted' }),
      Blog.countDocuments(),
      Partner.countDocuments(),
      Testimonial.countDocuments(),
      Service.countDocuments(),
    ])

  response.json({
    totalEnquiries,
    contactedEnquiries,
    totalBlogs,
    totalPartners,
    totalTestimonials,
    totalServices,
  })
})

module.exports = {
  loginAdmin,
  getAdminStats,
}
