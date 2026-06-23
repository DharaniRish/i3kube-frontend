const jwt = require('jsonwebtoken')

function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'i3cube-secret', {
    expiresIn: '7d',
  })
}

module.exports = generateToken
