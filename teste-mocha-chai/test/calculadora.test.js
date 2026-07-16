const { expect } = require("chai");
const { somar, subtrair, dividir } = require("../src/models/calculadora")

describe('Teste da calculadora', () => {
    it('Deve somar dois números', () => {
        const resultado = somar(2, 6);
        expect(resultado).to.equal(8);
    })

    it('Deve subtrair dois números', () => {
        expect(subtrair(10, 5)).to.equal(5);
    })

    it('Deve dividir dois números', () => {
        expect(dividir(10, 5)).to.equal(2);
    })
})