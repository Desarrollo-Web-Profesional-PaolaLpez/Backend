import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import Estudiante from '../db/models/estudiante.js'
import Curso from '../db/models/curso.js'
import {
  crearEstudianteService,
  listarEstudiantesService,
  obtenerEstudianteService,
  actualizarEstudianteService,
  eliminarEstudianteService,
} from '../services/estudiantes.js'

let mongoServer

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  const uri = mongoServer.getUri()
  await mongoose.connect(uri)
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

beforeEach(async () => {
  // Limpiar la BD antes de cada test
  await Estudiante.deleteMany()
  await Curso.deleteMany()
})

describe('Estudiantes CRUD', () => {
  let cursoId

  beforeEach(async () => {
    // Crear un curso de prueba
    const curso = await Curso.create({
      nombre: 'Node.js desde cero',
      descripcion: 'Curso introductorio de Node.js',
      duracion: 40,
    })
    cursoId = curso._id
  })

  test('Crear estudiante con nombre de curso', async () => {
    const estudiante = await crearEstudianteService({
      nombre: 'Ali',
      apellido: 'Martinez',
      email: 'alimtz@gmail.com',
      edad: 22,
      cursos: ['Node.js desde cero'], // Usando nombre del curso
    })

    expect(estudiante).toHaveProperty('_id')
    expect(estudiante.nombre).toBe('Ali')
    expect(estudiante.cursos.length).toBe(1)
    expect(estudiante.cursos[0].toString()).toBe(cursoId.toString())
  })

  test('Listar estudiantes', async () => {
    await crearEstudianteService({
      nombre: 'Ali',
      apellido: 'Martinez',
      email: 'alimtz@gmail.com',
      edad: 22,
      cursos: ['Node.js desde cero'],
    })

    const estudiantes = await listarEstudiantesService()
    expect(estudiantes.length).toBe(1)
    expect(estudiantes[0].nombre).toBe('Ali')
  })

  test('Obtener estudiante por ID', async () => {
    const estudiante = await crearEstudianteService({
       nombre: 'Ali',
      apellido: 'Martinez',
      email: 'alimtz@gmail.com',
      edad: 22,
      cursos: ['Node.js desde cero'],
    })

    const encontrado = await obtenerEstudianteService(estudiante._id)
    expect(encontrado.nombre).toBe('Ali')
    expect(encontrado.cursos[0].nombre).toBe('Node.js desde cero')
  })

  test('Actualizar estudiante', async () => {
    const estudiante = await crearEstudianteService({
        nombre: 'Ali',
      apellido: 'Martinez',
      email: 'alimtz@gmail.com',
      edad: 22,
      cursos: ['Node.js desde cero'],
    })

    const actualizado = await actualizarEstudianteService(estudiante._id, {
      edad: 23,
      cursos: ['Node.js desde cero'],
    })

    expect(actualizado.edad).toBe(23)
    expect(actualizado.cursos.length).toBe(1)
  })

  test('Eliminar estudiante', async () => {
    const estudiante = await crearEstudianteService({
      nombre: 'Ali',
      apellido: 'Martinez',
      email: 'alimtz@gmail.com',
      edad: 22,
      cursos: ['Node.js desde cero'],
    })
    
    await eliminarEstudianteService(estudiante._id)
    const encontrado = await Estudiante.findById(estudiante._id)
    expect(encontrado).toBeNull()
  })
})
