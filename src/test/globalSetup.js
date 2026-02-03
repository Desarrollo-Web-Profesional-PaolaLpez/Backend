import { MongoMemoryServer } from 'mongodb-memory-server'

export default async function globalSetup() {
  // Crear instancia de MongoDB en memoria
  const mongoServer = await MongoMemoryServer.create()

  // Obtener URI de conexión
  const mongoUri = mongoServer.getUri()

  // Definir variable de entorno para los tests
  process.env.DATABASE_URL = mongoUri

  // Guardar la instancia globalmente
  global.__MONGOINSTANCE = mongoServer
}
