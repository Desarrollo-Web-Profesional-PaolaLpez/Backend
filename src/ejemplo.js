import mongoose from 'mongoose'
import { initDatabase } from './db/init.js'
import Curso from './db/models/curso.js'

async function crearCurso() {
  try {
    // Conectar a la base de datos
    await initDatabase()

    // Crear curso de ejemplo
    const curso = new Curso({
      nombre: 'Node.js desde cero',
      descripcion: 'Curso introductorio de Node.js',
      duracion: 40,
      activo: true,
    })

    // Guardar en BD
    const resultado = await curso.save()

    console.log('✅ Curso creado correctamente:')
    console.log(resultado)
  } catch (error) {
    console.error('❌ Error al crear el curso:', error)
  } finally {
    // Cerrar conexión
    await mongoose.disconnect()
    console.log('🔌 Conexión cerrada')
  }
}

// Ejecutar script
crearCurso()
