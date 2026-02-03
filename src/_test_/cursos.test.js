import { jest } from '@jest/globals'
import mongoose from 'mongoose'

// ⏱️ timeout global para este archivo (Jest + ESM)
jest.setTimeout(15000)

// inicializa conexión a la DB
import '../db/init.js'

// modelo
import Curso from '../db/models/Curso.js'

describe('Cursos CRUD', () => {
  let curso

  beforeAll(async () => {
    // aseguramos que Mongo esté conectado
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect('mongodb://localhost:27017/curso')
    }

    await Curso.deleteMany()
  })

  afterAll(async () => {
    await Curso.deleteMany()
    await mongoose.connection.close()
  })

  test('Crear curso', async () => {
    curso = await Curso.create({
      nombre: 'Node.js desde cero',
      descripcion: 'Curso completo de Node.js',
      duracion: 40,
    })

    expect(curso).toBeDefined()
    expect(curso.nombre).toBe('Node.js desde cero')
  })

  test('Listar cursos', async () => {
    const cursos = await Curso.find()
    expect(Array.isArray(cursos)).toBe(true)
    expect(cursos.length).toBe(1)
  })

  test('Obtener curso por nombre', async () => {
    const encontrado = await Curso.findOne({
      nombre: 'Node.js desde cero',
    })

    expect(encontrado).not.toBeNull()
    expect(encontrado.nombre).toBe('Node.js desde cero')
  })

  test('Actualizar curso', async () => {
    const actualizado = await Curso.findOneAndUpdate(
      { nombre: 'Node.js desde cero' },
      { duracion: 50 },
      { new: true }
    )

    expect(actualizado).not.toBeNull()
    expect(actualizado.duracion).toBe(50)
  })

  test('Eliminar curso', async () => {
    const eliminado = await Curso.findOneAndDelete({
      nombre: 'Node.js desde cero',
    })

    expect(eliminado).not.toBeNull()

    const cursos = await Curso.find()
    expect(cursos.length).toBe(0)
  })
})
