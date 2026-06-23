const jwt = require('jsonwebtoken')
const AdminUser = require('../models/AdminUser')

async function protect(request, response, next) {
  const authorization = request.headers.authorization

  if (!authorization || !authorization.startsWith('Bearer ')) {
    response.status(401)
    return next(new Error('Not authorized'))
  }

  const token = authorization.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'i3cube-secret')
    request.user = await AdminUser.findById(decoded.id).select('-password')
    return next()
  } catch (error) {
    response.status(401)
    return next(new Error('Invalid token'))
  }
}

module.exports = {
  protect,
}
