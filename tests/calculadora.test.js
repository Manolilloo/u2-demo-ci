// Importamos solo lo que necesitamos testear
// ¡Actualizado para incluir 'restar'!
const { sumar, restar, multiplicar, dividir } = require('../src/calculadora');

// 'describe' agrupa tests relacionados. Es bueno para organizar.
describe('Pruebas para la Calculadora', () => {

  // 'it' (o 'test') define un caso de prueba individual.
  // La descripción debe ser clara: "debería..."
  it('debería sumar dos números correctamente', () => {
    
    // 'expect()' es la función de aserción de Jest.
    // .toBe() es un "comparador" (matcher) que usa === (igualdad estricta).
    expect(sumar(2, 2)).toBe(4);
    expect(sumar(10, -5)).toBe(5);
    expect(sumar(0, 0)).toBe(0);

  });

  it('debería restar dos números correctamente', () => {
    expect(restar(5, 3)).toBe(2);
    expect(restar(10, 15)).toBe(-5);
    expect(restar(0, 0)).toBe(0);
  });

  it('debería multiplicar dos números correctamente', () => {
    expect(multiplicar(3, 4)).toBe(12);
    expect(multiplicar(-2, 5)).toBe(-10);
    expect(multiplicar(0, 100)).toBe(0);
  });

  it('debería dividir dos números correctamente', () => {
    expect(dividir(10, 2)).toBe(5);
    expect(dividir(-9, 3)).toBe(-3);
    expect(dividir(0, 5)).toBe(0);
  });
});