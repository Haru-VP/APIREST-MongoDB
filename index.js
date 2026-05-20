require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const Product = require('./modelos/products.model')
const app = express()

app.use(express.json()) // Middleware para parsear JSON en el cuerpo de las solicitudes 
app.use(express.urlencoded({ extended: false })) // Middleware para parsear datos de formularios en el cuerpo de las solicitudes

app.get('/', (req, res) => { 
    res.send('Hello desde Node API en curso!')
})

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find()
        res.status(200).json(products)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

app.get('/api/product/:id', async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id)
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }
        res.status(200).json(product)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})


app.post('/api/products', async (req, res) =>{
    try{
        const product = await Product.create(req.body)
        res.status(200).json(product)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

app.put('/api/product/:id', async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findByIdAndUpdate(id, req.body,)
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }
        const updatedProduct = await Product.findById(id)
        res.status(200).json(updatedProduct)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

app.delete('/api/product/:id', async (req, res) => {
    try {
        const { id } = req.params
        const productDelete = await Product.findByIdAndDelete(id)
        if (!productDelete) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }
        res.status(200).json({ message: 'Producto eliminado' })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})


mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('Conexión exitosa a MongoDB')
    app.listen(process.env.PORT || 3000, () => {
    console.log(`Server listening on port ${process.env.PORT || 3000}`)
    })
})
.catch((error) => {
    console.error('Error al conectar a MongoDB:', error)
})

