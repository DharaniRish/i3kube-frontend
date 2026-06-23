const bcrypt = require('bcryptjs')
const AdminUser = require('../models/AdminUser')

async function seedDefaultAdmin() {
  const existingAdmin = await AdminUser.findOne()

  if (existingAdmin) {
    return
  }

  const password = process.env.ADMIN_PASSWORD || 'Admin@123'
  const hashedPassword = await bcrypt.hash(password, 10)

  await AdminUser.create({
    name: process.env.ADMIN_NAME || 'I3CUBE Admin',
    email: process.env.ADMIN_EMAIL || 'admin@i3cube.in',
    password: hashedPassword,
  })

  console.log('Default admin user seeded')
}

module.exports = seedDefaultAdmin
