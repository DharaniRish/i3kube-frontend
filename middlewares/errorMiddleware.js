function notFound(request, response, next) {
  const error = new Error(`Route not found: ${request.originalUrl}`)
  response.status(404)
  next(error)
}

function errorHandler(error, _request, response, _next) {
  const statusCode = response.statusCode && response.statusCode !== 200 ? response.statusCode : 500

  response.status(statusCode).json({
    message: error.message || 'Server error',
    stack: process.env.NODE_ENV === 'production' ? null : error.stack,
  })
}

module.exports = {
  notFound,
  errorHandler,
}
