function sumar(a, b) {
  // Simulación de código simple
  return a + b;
}

function restar(a, b) {
  // Simulación de código simple
  return a - b;
}

function multiplicar(a, b) {
  // Simulación de código simple
  return a * b;
}

function dividir(a, b) {
  // Simulación de código simple
  if (b === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return a / b;
}

function mensaje() {
  return 'Este es un mensaje de prueba 2.';
}

// Exportamos las funciones que queremos que sean "públicas"
// para que los tests (y otras partes de la app) puedan usarlas.
module.exports = { sumar, restar, multiplicar, dividir, mensaje };