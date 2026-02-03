import mongoose from 'mongoose'
import { initDatabase } from '../db/initDatabase.js'

beforeAll(async () => {
  // Inicializa la base de datos antes de los tests
  await initDatabase()
})

afterAll(async () => {
  // Desconecta mongoose al terminar los tests del archivo
  await mongoose.connection.close()
})
