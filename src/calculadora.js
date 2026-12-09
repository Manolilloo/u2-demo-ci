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


function multiplicar(a, b) {
  // Simulación de código simple
  return a * b;
}

function dividir(a, b) {
  return a / b;
}
// Exportamos las funciones que queremos que sean "públicas"
// para que los tests (y otras partes de la app) puedan usarlas.
// ¡No olvidar añadir la nueva función aquí!
module.exports = { sumar, restar, multiplicar, dividir, mensaje };


//pruebo si ci va