import mongoose from 'mongoose'
import readline from 'readline-sync'
import Curso from './src/db/models/Curso.js'
import Estudiante from './src/db/models/Estudiante.js'

// =======================
// CONEXIÓN
// =======================
await mongoose.connect('mongodb://localhost:27017/curso')
console.log('✅ Conectado a MongoDB')

// =======================
// MENÚ
// =======================
function menu() {
  console.log(`
===========================
📚 SISTEMA CURSOS / ESTUDIANTES
===========================
1) Ver cursos
2) Crear curso
3) Editar curso
4) Eliminar curso
5) Ordenar cursos
---------------------------
6) Ver estudiantes
7) Crear estudiante
8) Editar estudiante
9) Eliminar estudiante
10) Ordenar estudiantes
---------------------------
0) Salir
`)
  return readline.questionInt('👉 Opción: ')
}

// =======================
// CURSOS
// =======================
async function verCursos() {
  const cursos = await Curso.find()
  console.table(
    cursos.map(c => ({
      id: c._id.toString(),
      nombre: c.nombre,
      duracion: c.duracion,
      activo: c.activo,
    }))
  )
}

async function crearCurso() {
  const nombre = readline.question('Nombre: ')
  const descripcion = readline.question('Descripción: ')
  const duracion = readline.questionInt('Duración (horas): ')
  const activo = readline.keyInYN('¿Activo? ')

  await Curso.create({ nombre, descripcion, duracion, activo })
  console.log('✅ Curso creado')
}

async function editarCurso() {
  const cursos = await Curso.find()
  if (cursos.length === 0) {
    console.log('⚠️ No hay cursos')
    return
  }

  cursos.forEach((c, i) => console.log(`${i + 1}) ${c.nombre}`))
  const index = readline.questionInt('Selecciona curso: ') - 1
  const curso = cursos[index]

  if (!curso) {
    console.log('❌ Curso no válido')
    return
  }

  const campo = readline.question(
    'Campo a editar (nombre, descripcion, duracion, activo): '
  )

  let valor
  if (campo === 'duracion') valor = readline.questionInt('Nuevo valor: ')
  else if (campo === 'activo') valor = readline.keyInYN('¿Activo? ')
  else valor = readline.question('Nuevo valor: ')

  curso[campo] = valor
  await curso.save()
  console.log('✏️ Curso actualizado')
}

async function eliminarCurso() {
  const cursos = await Curso.find()
  if (cursos.length === 0) {
    console.log('⚠️ No hay cursos')
    return
  }

  cursos.forEach((c, i) => console.log(`${i + 1}) ${c.nombre}`))
  const index = readline.questionInt('Eliminar cuál: ') - 1

  if (cursos[index]) {
    await Curso.findByIdAndDelete(cursos[index]._id)
    console.log('🗑 Curso eliminado')
  } else {
    console.log('❌ Curso no válido')
  }
}

async function ordenarCursos() {
  const tipo = readline.question('Ordenar por nombre (asc / desc): ')
  const orden = tipo === 'desc' ? -1 : 1

  const cursos = await Curso.find().sort({ nombre: orden })
  console.table(
    cursos.map(c => ({
      id: c._id.toString(),
      nombre: c.nombre,
      duracion: c.duracion,
      activo: c.activo,
    }))
  )
}

// =======================
// ESTUDIANTES
// =======================
async function verEstudiantes() {
  const estudiantes = await Estudiante.find().populate('cursos')
  console.table(
    estudiantes.map(e => ({
      id: e._id.toString(),
      nombre: `${e.nombre} ${e.apellido}`,
      email: e.email,
      edad: e.edad,
      activo: e.activo,
      cursos: e.cursos.map(c => c.nombre).join(', '),
    }))
  )
}

async function crearEstudiante() {
  const cursos = await Curso.find()
  if (cursos.length === 0) {
    console.log('❌ Debes crear al menos un curso primero')
    return
  }

  cursos.forEach((c, i) => console.log(`${i + 1}) ${c.nombre}`))
  const cursoIndex = readline.questionInt('Curso: ') - 1
  const curso = cursos[cursoIndex]

  if (!curso) {
    console.log('❌ Curso no válido')
    return
  }

  await Estudiante.create({
    nombre: readline.question('Nombre: '),
    apellido: readline.question('Apellido: '),
    email: readline.questionEMail('Email: '),
    edad: readline.questionInt('Edad: '),
    activo: readline.keyInYN('¿Activo? '),
    cursos: [curso._id],
  })

  console.log('✅ Estudiante creado')
}

async function editarEstudiante() {
  const estudiantes = await Estudiante.find().populate('cursos')
  if (estudiantes.length === 0) {
    console.log('⚠️ No hay estudiantes')
    return
  }

  estudiantes.forEach((e, i) =>
    console.log(`${i + 1}) ${e.nombre} ${e.apellido}`)
  )

  const index = readline.questionInt('Selecciona estudiante: ') - 1
  const estudiante = estudiantes[index]

  if (!estudiante) {
    console.log('❌ Estudiante no válido')
    return
  }

  console.log(`
Campos disponibles:
- nombre
- apellido
- email
- edad
- activo
- cursos
`)

  const campo = readline.question('Campo a editar: ')

  if (campo === 'cursos') {
    const cursos = await Curso.find()
    cursos.forEach((c, i) => console.log(`${i + 1}) ${c.nombre}`))
    const cursoIndex = readline.questionInt('Nuevo curso: ') - 1

    if (!cursos[cursoIndex]) {
      console.log('❌ Curso no válido')
      return
    }

    estudiante.cursos = [cursos[cursoIndex]._id]
    await estudiante.save()
    console.log('✅ Curso actualizado')
    return
  }

  let valor
  if (campo === 'edad') valor = readline.questionInt('Nuevo valor: ')
  else if (campo === 'activo') valor = readline.keyInYN('¿Activo? ')
  else valor = readline.question('Nuevo valor: ')

  estudiante[campo] = valor
  await estudiante.save()
  console.log('✏️ Estudiante actualizado')
}

async function eliminarEstudiante() {
  const estudiantes = await Estudiante.find()
  if (estudiantes.length === 0) {
    console.log('⚠️ No hay estudiantes')
    return
  }

  estudiantes.forEach((e, i) =>
    console.log(`${i + 1}) ${e.nombre} ${e.apellido}`)
  )

  const index = readline.questionInt('Eliminar cuál: ') - 1

  if (estudiantes[index]) {
    await Estudiante.findByIdAndDelete(estudiantes[index]._id)
    console.log('🗑 Estudiante eliminado')
  } else {
    console.log('❌ Estudiante no válido')
  }
}

async function ordenarEstudiantes() {
  const tipo = readline.question('Ordenar por nombre (asc / desc): ')
  const orden = tipo === 'desc' ? -1 : 1

  const estudiantes = await Estudiante.find()
    .populate('cursos')
    .sort({ nombre: orden })

  console.table(
    estudiantes.map(e => ({
      id: e._id.toString(),
      nombre: `${e.nombre} ${e.apellido}`,
      email: e.email,
      edad: e.edad,
      activo: e.activo,
      cursos: e.cursos.map(c => c.nombre).join(', '),
    }))
  )
}

// =======================
// LOOP PRINCIPAL
// =======================
let opcion
do {
  opcion = menu()
  switch (opcion) {
    case 1: await verCursos(); break
    case 2: await crearCurso(); break
    case 3: await editarCurso(); break
    case 4: await eliminarCurso(); break
    case 5: await ordenarCursos(); break
    case 6: await verEstudiantes(); break
    case 7: await crearEstudiante(); break
    case 8: await editarEstudiante(); break
    case 9: await eliminarEstudiante(); break
    case 10: await ordenarEstudiantes(); break
  }
} while (opcion !== 0)

await mongoose.disconnect()
console.log('👋 Hasta luegoo')
process.exit(0)
