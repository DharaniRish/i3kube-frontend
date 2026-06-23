const asyncHandler = require('../utils/asyncHandler')
const Partner = require('../models/Partner')

const getPartners = asyncHandler(async (_request, response) => {
  const partners = await Partner.find().sort({ createdAt: -1 })
  response.json(partners)
})

const createPartner = asyncHandler(async (request, response) => {
  const partner = await Partner.create(request.body)
  response.status(201).json(partner)
})

const updatePartner = asyncHandler(async (request, response) => {
  const partner = await Partner.findById(request.params.id)

  if (!partner) {
    response.status(404)
    throw new Error('Partner not found')
  }

  Object.assign(partner, request.body)
  const updatedPartner = await partner.save()
  response.json(updatedPartner)
})

const deletePartner = asyncHandler(async (request, response) => {
  const partner = await Partner.findById(request.params.id)

  if (!partner) {
    response.status(404)
    throw new Error('Partner not found')
  }

  await partner.deleteOne()
  response.json({ message: 'Partner deleted' })
})

module.exports = {
  getPartners,
  createPartner,
  updatePartner,
  deletePartner,
}
