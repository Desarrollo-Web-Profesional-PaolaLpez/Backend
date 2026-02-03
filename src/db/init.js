import mongoose from 'mongoose'

const DATABASE_URL = 'mongodb://localhost:27017/curso'

mongoose.connection.on('open', () => {
  console.info('✅ Conectado a MongoDB:', DATABASE_URL)
})

mongoose.connection.on('error', (err) => {
  console.error('❌ Error MongoDB:', err)
})

// 🔥 conexión inmediata y esperable
await mongoose.connect(DATABASE_URL)

export default mongoose
