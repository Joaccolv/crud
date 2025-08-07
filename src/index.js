import express from 'express'
import { engine } from 'express-handlebars'
import morgan from 'morgan'
import {join, dirname} from 'path'
import { config } from 'process'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import personasRoutes from './routes/persona.routes.js'

//inicializacion 
const app = express()
const __dirname = dirname(fileURLToPath(import.meta.url)) //forma de usar dirname cuando tenemos module
dotenv.config()
//configuracion
// ' "" || 0 || false || null || undefined '
const port = process.env.PORT || 3000 //recibe un puerto o corre en puerto 3000
app.set('views', join(__dirname, 'views'))
app.engine('.hbs', engine({
    defaultLayout: 'main',
    layoutsDir: join (app.get('views'), 'layouts'),
    partialsDir: join (app.get('views'), 'partials'),
    extname: '.hbs'
}))

app.set('view engine', '.hbs')

//middlewares
app.use(morgan('dev')) //revisa peticiones http
app.use(express.urlencoded({extended: false})) //lee datos de formularios enviados desde el html con el metodo post o put
app.use(express.json()) // para leer archivos .json


//rutas

app.get('/', (req, res) => {
    res.render('index')
})
app.get('/createUser', (req, res) => {
    res.render('createUser')
})
app.post('/enviar', (req,res) => {

})

app.use(personasRoutes)

//archivos publicos 
app.use(express.static(join(__dirname, 'public')))


//Correr servidor                               
app.listen(port, () => {
    console.log('server listening on port', port)
})