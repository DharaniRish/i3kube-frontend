const asyncHandler = require('../utils/asyncHandler')
const Testimonial = require('../models/Testimonial')

const getTestimonials = asyncHandler(async (_request, response) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 })
  response.json(testimonials)
})

const createTestimonial = asyncHandler(async (request, response) => {
  const testimonial = await Testimonial.create(request.body)
  response.status(201).json(testimonial)
})

const updateTestimonial = asyncHandler(async (request, response) => {
  const testimonial = await Testimonial.findById(request.params.id)

  if (!testimonial) {
    response.status(404)
    throw new Error('Testimonial not found')
  }

  Object.assign(testimonial, request.body)
  const updatedTestimonial = await testimonial.save()
  response.json(updatedTestimonial)
})

const deleteTestimonial = asyncHandler(async (request, response) => {
  const testimonial = await Testimonial.findById(request.params.id)

  if (!testimonial) {
    response.status(404)
    throw new Error('Testimonial not found')
  }

  await testimonial.deleteOne()
  response.json({ message: 'Testimonial deleted' })
})

module.exports = {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
}
