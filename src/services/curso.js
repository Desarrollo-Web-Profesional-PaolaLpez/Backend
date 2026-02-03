import Curso from '../db/models/curso.js'

export async function crearCurso(data) {
  const curso = new Curso(data)
  return curso.save()
}

export async function obtenerCursos() {
  return Curso.find()
}

export async function obtenerCursoPorId(id) {
  return Curso.findById(id)
}
