const { expect } = require('chai');
const { dividir } = require('../src/services/Calculadora.service')
const sinon = require('sinon')
const calculadora = require('../src/models/calculadora')

describe('Calculadora Service', () => {
    afterEach(() => {
        sinon.restore();

        it('deve dividir corretamente', () => {
            const stub = sinon.stub(calculadora, 'dividir').returns(5);

            const resultado = dividir(10, 2);
            expect(resultado).to.equal(5);

            sinon.assert.calledOnce(stub);
            sinon.assert.calledWithExactly(stub, 10, 2);
        });

        it('deve lançar erro ao dividir por zero', () => {
            expect(() => {
                dividir(10, 0);
            }).to.throw('O divisor não pode ser zero');
        });
    })
});