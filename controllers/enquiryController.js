const asyncHandler = require('../utils/asyncHandler')
const Enquiry = require('../models/Enquiry')
const { sendEnquiryNotification } = require('../config/mailer')

const createEnquiry = asyncHandler(async (request, response) => {
  const enquiry = await Enquiry.create({
    name: request.body.name,
    phone: request.body.phone,
    email: request.body.email,
    service: request.body.service,
    message: request.body.message,
    source: request.body.source || 'website',
    page: request.body.page || '/',
  })

  sendEnquiryNotification(enquiry).catch((error) => {
    console.error('Enquiry email failed', error.message)
  })

  response.status(201).json(enquiry)
})

const getEnquiries = asyncHandler(async (_request, response) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 })
  response.json(enquiries)
})

const updateEnquiry = asyncHandler(async (request, response) => {
  const enquiry = await Enquiry.findById(request.params.id)

  if (!enquiry) {
    response.status(404)
    throw new Error('Enquiry not found')
  }

  enquiry.status = request.body.status || enquiry.status
  const updatedEnquiry = await enquiry.save()

  response.json(updatedEnquiry)
})

const deleteEnquiry = asyncHandler(async (request, response) => {
  const enquiry = await Enquiry.findById(request.params.id)

  if (!enquiry) {
    response.status(404)
    throw new Error('Enquiry not found')
  }

  await enquiry.deleteOne()
  response.json({ message: 'Enquiry deleted' })
})

module.exports = {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry,
}
