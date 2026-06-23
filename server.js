const app = require('./app')
const { connectDatabase } = require('./config/db')

const port = process.env.PORT || 5000

async function bootstrap() {
  await connectDatabase()

  app.listen(port, () => {
    console.log(`I3CUBE backend listening on port ${port}`)
  })
}

bootstrap().catch((error) => {
  console.error('Unable to start server', error)
  process.exit(1)
})
