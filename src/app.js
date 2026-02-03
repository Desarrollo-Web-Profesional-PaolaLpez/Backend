import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { postsRoutes } from './routes/cursos.js'
const app = express()
app.use(cors())
app.use(bodyParser.json())
postsRoutes(app)
app.get('/', (req, res) => {
 res.send('Hola desde Express!')
})
export { app }
