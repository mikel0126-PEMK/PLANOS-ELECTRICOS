
// Reglas simplificadas del REBT para secciones de cable y tubo
export const REBT_RULES = {
  C1: { circuito: 'Iluminación', cable: 1.5, tubo: 16 },
  C2: { circuito: 'Tomas de corriente', cable: 2.5, tubo: 20 },
  C3: { circuito: 'Cocina y horno', cable: 6, tubo: 25 },
  C4: { circuito: 'Lavadora, lavavajillas, termo', cable: 4, tubo: 25 }, // Ejemplo
  C5: { circuito: 'Baño, auxiliares de cocina', cable: 2.5, tubo: 20 }, // Ejemplo
};

// Colores normalizados para los cables
export const WIRE_COLORS = {
  phase: ['#6F4E37', 'black', 'gray'], // Marrón, Negro, Gris
  neutral: '#0000FF', // Azul
  ground: '#32CD32', // Verde-amarillo (usamos verde sólido por simplicidad)
};
