const express = require('express')
const calculadoraController = require('./controllers/Calculadora.controller');
const { dividir } = require('./models/calculadora');

const app = express()

app.use(express.json());

app.post(
    '/calculadora/dividir',
    calculadoraController.dividir
)

module.exports = app
