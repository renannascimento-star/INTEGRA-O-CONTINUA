const { expect } = require('chai')
const request = require('supertest')
const app = require('../src/app')
const sinon = require('sinon')
const calculadoraService = require('../src/services/Calculadora.service')

describe(' Calculadora controller', () => {
    it('deve retornar 200 sem Mock', async () => {
        const response = await request(app)
            .post('/calculadora/dividir')
            .send({
                a: 10,
                b: 2
            })
        expect(response.status).to.equal(200);
        expect(response.body.resultado).to.equal(5);
    })

    it('deve retornar 200 com Mock', async () => {

        const stub = sinon.stub(calculadoraService, 'dividir');
        stub.returns(9);

        const response = await request(app)
            .post('/calculadora/dividir')
            .send({
                a: 90,
                b: 10
            })
        expect(response.status).to.equal(200);
        expect(response.body.resultado).to.equal(9);
    })
})