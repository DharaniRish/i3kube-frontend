const asyncHandler = require('../utils/asyncHandler')
const Service = require('../models/Service')

const normalizeServicePayload = (body) => ({
  ...body,
  highlights: Array.isArray(body.highlights)
    ? body.highlights
    : String(body.highlights || '')
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
})

const getServices = asyncHandler(async (_request, response) => {
  const services = await Service.find().sort({ sortOrder: 1, createdAt: -1 })
  response.json(services)
})

const createService = asyncHandler(async (request, response) => {
  const service = await Service.create(normalizeServicePayload(request.body))
  response.status(201).json(service)
})

const updateService = asyncHandler(async (request, response) => {
  const service = await Service.findById(request.params.id)

  if (!service) {
    response.status(404)
    throw new Error('Service not found')
  }

  Object.assign(service, normalizeServicePayload(request.body))
  const updatedService = await service.save()
  response.json(updatedService)
})

const deleteService = asyncHandler(async (request, response) => {
  const service = await Service.findById(request.params.id)

  if (!service) {
    response.status(404)
    throw new Error('Service not found')
  }

  await service.deleteOne()
  response.json({ message: 'Service deleted' })
})

module.exports = {
  getServices,
  createService,
  updateService,
  deleteService,
}
