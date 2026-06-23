const mongoose = require('mongoose')

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Closed'],
      default: 'New',
    },
    source: {
      type: String,
      default: 'website',
    },
    page: {
      type: String,
      default: '/',
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model('Enquiry', enquirySchema)
