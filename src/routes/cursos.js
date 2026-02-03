import { Router } from 'express'
import {
  crearCursoService,
  listarCursosService,
  obtenerCursoService,
  actualizarCursoService,
  eliminarCursoService,
} from '../services/cursos.js'

const router = Router()

// GET /cursos
router.get('/', async (req, res) => {
  try {
    const cursos = await listarCursosService()
    res.json(cursos)
  } catch {
    res.status(500).json({ message: 'Error interno del servidor' })
  }
})

// GET /cursos/:id
router.get('/:id', async (req, res) => {
  try {
    const curso = await obtenerCursoService(req.params.id)

    if (!curso) {
      return res.status(404).json({ message: 'Curso no encontrado' })
    }

    res.json(curso)
  } catch {
    res.status(500).json({ message: 'Error interno del servidor' })
  }
})

// POST /cursos
router.post('/', async (req, res) => {
  try {
    const curso = await crearCursoService(req.body)
    res.status(201).json(curso)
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

// PUT /cursos/:id
router.put('/:id', async (req, res) => {
  try {
    const curso = await actualizarCursoService(req.params.id, req.body)

    if (!curso) {
      return res.status(404).json({ message: 'Curso no encontrado' })
    }

    res.json(curso)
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

// DELETE /cursos/:id
router.delete('/:id', async (req, res) => {
  try {
    const curso = await eliminarCursoService(req.params.id)

    if (!curso) {
      return res.status(404).json({ message: 'Curso no encontrado' })
    }

    res.json({ message: 'Curso eliminado correctamente' })
  } catch {
    res.status(400).json({ message: 'ID de curso inválido' })
  }
})

export default router
