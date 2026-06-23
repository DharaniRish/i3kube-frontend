const crypto = require('crypto')
require('dotenv').config()

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary configuration is missing')
  }

  return { cloudName, apiKey, apiSecret }
}

function createSignature(params, apiSecret) {
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&')

  return crypto.createHash('sha1').update(`${payload}${apiSecret}`).digest('hex')
}

async function uploadImageToCloudinary(file) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig()
  const timestamp = Math.floor(Date.now() / 1000)
  const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'ikube/blogs'
  const signature = createSignature({ folder, timestamp }, apiSecret)
  const dataUri = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`
  const formData = new FormData()

  formData.append('file', dataUri)
  formData.append('api_key', apiKey)
  formData.append('timestamp', String(timestamp))
  formData.append('folder', folder)
  formData.append('signature', signature)

  const uploadResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData,
    },
  )
  const payload = await uploadResponse.json()

  if (!uploadResponse.ok) {
    throw new Error(payload.error?.message || 'Cloudinary upload failed')
  }

  return {
    publicId: payload.public_id,
    secureUrl: payload.secure_url,
  }
}

module.exports = {
  uploadImageToCloudinary,
}
