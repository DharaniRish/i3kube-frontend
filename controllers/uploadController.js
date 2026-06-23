const asyncHandler = require('../utils/asyncHandler')
const { uploadImageToCloudinary } = require('../config/cloudinary')

const uploadImage = asyncHandler(async (request, response) => {
  if (!request.file) {
    response.status(400)
    throw new Error('Image file is required')
  }

  const uploadedImage = await uploadImageToCloudinary(request.file)

  response.status(201).json({
    message: 'File uploaded successfully',
    url: uploadedImage.secureUrl,
    publicId: uploadedImage.publicId,
  })
})

module.exports = {
  uploadImage,
}
