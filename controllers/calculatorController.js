const asyncHandler = require('../utils/asyncHandler')
const CalculatorSetting = require('../models/CalculatorSetting')

const defaultCalculatorValues = {
  sip: { annualRate: 12 },
  emi: { annualRate: 8.25 },
  retirement: { inflation: 6 },
}

const getCalculatorSettings = asyncHandler(async (_request, response) => {
  const document = await CalculatorSetting.findOne({ key: 'site-calculators' })

  response.json(document?.values || defaultCalculatorValues)
})

const updateCalculatorSettings = asyncHandler(async (request, response) => {
  const document = await CalculatorSetting.findOneAndUpdate(
    { key: 'site-calculators' },
    { values: request.body },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  )

  response.json(document.values)
})

module.exports = {
  getCalculatorSettings,
  updateCalculatorSettings,
}
