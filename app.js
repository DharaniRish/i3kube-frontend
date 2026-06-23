const path = require('path')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const compression = require('compression')
const cookieParser = require('cookie-parser')
require('dotenv').config()

const enquiryRoutes = require('./routes/enquiryRoutes')
const adminRoutes = require('./routes/adminRoutes')
const blogRoutes = require('./routes/blogRoutes')
const partnerRoutes = require('./routes/partnerRoutes')
const testimonialRoutes = require('./routes/testimonialRoutes')
const serviceRoutes = require('./routes/serviceRoutes')
const calculatorRoutes = require('./routes/calculatorRoutes')
const uploadRoutes = require('./routes/uploadRoutes')
const { notFound, errorHandler } = require('./middlewares/errorMiddleware')
const { isDatabaseConnected, requireDatabase } = require('./config/db')

const app = express()

app.use(
  cors({
    origin: process.env.FRONTEND_URL || true,
    credentials: true,
  }),
)
app.use(helmet())
app.use(compression())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/', (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'I3CUBE Backend API Running 🚀',
  })
})

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    service: 'I3CUBE API',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
  })
})

app.use('/api/enquiry', requireDatabase, enquiryRoutes)
app.use('/api/admin', requireDatabase, adminRoutes)
app.use('/api/blogs', requireDatabase, blogRoutes)
app.use('/api/partners', requireDatabase, partnerRoutes)
app.use('/api/testimonials', requireDatabase, testimonialRoutes)
app.use('/api/services', requireDatabase, serviceRoutes)
app.use('/api/calculators', requireDatabase, calculatorRoutes)
app.use('/api/upload', requireDatabase, uploadRoutes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
