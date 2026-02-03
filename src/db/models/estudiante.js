import mongoose from 'mongoose'

const { Schema, model, models } = mongoose

const estudianteSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    apellido: {
      type: String,
      required: [true, 'El apellido es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    edad: {
      type: Number,
      required: [true, 'La edad es obligatoria'],
      min: [0, 'La edad no puede ser negativa'],
    },
    activo: {
      type: Boolean,
      default: true,
    },
    cursos: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Curso',
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

/**
 * Evita OverwriteModelError en tests y hot reload
 */
const Estudiante =
  models.Estudiante || model('Estudiante', estudianteSchema)

export default Estudiante
