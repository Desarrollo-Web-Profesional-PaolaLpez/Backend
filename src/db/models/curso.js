import mongoose from 'mongoose'

const cursoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    duracion: { type: Number, required: true },
    activo: { type: Boolean, default: true },
  },
  { timestamps: true }
)

const Curso = mongoose.model('Curso', cursoSchema)

export default Curso
