import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import './src/db/init.js'      // 👈 SOLO IMPORTA, NO LLAMES NADA
import cursosRouter from './src/routes/cursos.js'
import estudiantesRouter from './src/routes/estudiantes.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/cursos', cursosRouter)
app.use('/estudiantes', estudiantesRouter)

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Backend funcionando 🚀' })
})

app.listen(PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
)
