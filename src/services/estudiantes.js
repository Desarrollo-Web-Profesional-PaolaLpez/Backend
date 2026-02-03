import Estudiante from '../db/models/estudiante.js'
import Curso from '../db/models/curso.js'

// Crear estudiante usando nombres de cursos
export async function crearEstudianteService(data) {
  // Si hay cursos, buscar sus IDs por nombre
  if (data.cursos && data.cursos.length > 0) {
    const cursosEncontrados = await Curso.find({
      nombre: { $in: data.cursos } // busca por nombre
    })
    data.cursos = cursosEncontrados.map(c => c._id) // reemplaza nombres por IDs
  }
  return await Estudiante.create(data)
}

// Listar todos los estudiantes con nombres de cursos
export async function listarEstudiantesService() {
  return await Estudiante.find().populate('cursos', 'nombre descripcion duracion')
}

// Obtener estudiante por ID con nombres de cursos
export async function obtenerEstudianteService(id) {
  return await Estudiante.findById(id).populate('cursos', 'nombre descripcion duracion')
}

// Actualizar estudiante usando nombres de cursos
export async function actualizarEstudianteService(id, data) {
  if (data.cursos && data.cursos.length > 0) {
    const cursosEncontrados = await Curso.find({
      nombre: { $in: data.cursos }
    })
    data.cursos = cursosEncontrados.map(c => c._id)
  }
  return await Estudiante.findByIdAndUpdate(id, data, { new: true, runValidators: true })
}

// Eliminar estudiante por ID
export async function eliminarEstudianteService(id) {
  return await Estudiante.findByIdAndDelete(id)
}
