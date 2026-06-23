const mongoose = require('mongoose')

const calculatorSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },
    values: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model('CalculatorSetting', calculatorSettingSchema)
