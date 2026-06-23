const mongoose = require('mongoose')
const seedDefaultAdmin = require('../utils/seedDefaultAdmin')

async function connectDatabase() {
  const mongoUri =
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/i3cube-finance'

  mongoose.set('strictQuery', true)
  mongoose.set('bufferCommands', false)
  mongoose.set('bufferTimeoutMS', 5000)

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: Number(process.env.MONGODB_SERVER_SELECTION_TIMEOUT_MS || 5000),
    socketTimeoutMS: Number(process.env.MONGODB_SOCKET_TIMEOUT_MS || 45000),
  })
  await seedDefaultAdmin()
  console.log('MongoDB connected')
}

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

function requireDatabase(_request, response, next) {
  if (isDatabaseConnected()) {
    next()
    return
  }

  response.status(503).json({
    message: 'Database unavailable. Check MongoDB connection settings and network access.',
  })
}

module.exports = {
  connectDatabase,
  isDatabaseConnected,
  requireDatabase,
}
