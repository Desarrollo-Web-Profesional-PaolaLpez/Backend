import Curso from '../db/models/curso.js'

// POST /cursos
export async function crearCursoService(data) {
  return await Curso.create(data)
}

// GET /cursos
export async function listarCursosService() {
  return await Curso.find()
}

// GET /cursos/:id
export async function obtenerCursoService(id) {
  return await Curso.findById(id)
}

export async function obtenerCursoPorNombreService(nombre) {
  return await Curso.findOne({ nombre })
}


// PUT /cursos/:id
export async function actualizarCursoService(id, data) {
  return await Curso.findByIdAndUpdate(id, data, { new: true, runValidators: true })
}

// DELETE /cursos/:id
export async function eliminarCursoService(id) {
  return await Curso.findByIdAndDelete(id)
}
