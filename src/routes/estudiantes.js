import { Router } from 'express'
import {
  crearEstudianteService,
  listarEstudiantesService,
  obtenerEstudianteService,
  actualizarEstudianteService,
  eliminarEstudianteService,
} from '../services/estudiantes.js'

const router = Router()

// GET /estudiantes
router.get('/', async (req, res) => {
  try {
    const estudiantes = await listarEstudiantesService()
    res.json(estudiantes)
  } catch {
    res.status(500).json({ message: 'Error al obtener los estudiantes' })
  }
})

// GET /estudiantes/:id
router.get('/:id', async (req, res) => {
  try {
    const estudiante = await obtenerEstudianteService(req.params.id)
    if (!estudiante) return res.status(404).json({ message: 'Estudiante no encontrado' })
    res.json(estudiante)
  } catch {
    res.status(400).json({ message: 'ID de estudiante inválido' })
  }
})

// POST /estudiantes
router.post('/', async (req, res) => {
  try {
    const estudiante = await crearEstudianteService(req.body)
    res.status(201).json(estudiante)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Datos inválidos',
        errors: Object.values(error.errors).map(err => err.message),
      })
    }
    res.status(500).json({ message: 'Error interno del servidor' })
  }
})

// PUT /estudiantes/:id
router.put('/:id', async (req, res) => {
  try {
    const estudiante = await actualizarEstudianteService(req.params.id, req.body)
    if (!estudiante) return res.status(404).json({ message: 'Estudiante no encontrado' })
    res.json(estudiante)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Datos inválidos',
        errors: Object.values(error.errors).map(err => err.message),
      })
    }
    res.status(500).json({ message: 'Error interno del servidor' })
  }
})

// DELETE /estudiantes/:id
router.delete('/:id', async (req, res) => {
  try {
    const estudiante = await eliminarEstudianteService(req.params.id)
    if (!estudiante) return res.status(404).json({ message: 'Estudiante no encontrado' })
    res.json({ message: 'Estudiante eliminado correctamente' })
  } catch {
    res.status(400).json({ message: 'ID de estudiante inválido' })
  }
})

export default router
