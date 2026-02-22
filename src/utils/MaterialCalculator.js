
// src/utils/MaterialCalculator.js
import { REBT_RULES, WIRE_COLORS } from '../constants/rebt';

const CORRECTION_FACTOR = 1.15; // +15% para desperdicio y curvas

/**
 * Procesa los objetos del lienzo de Fabric.js y genera un listado de materiales.
 * @param {Array} fabricObjects - Un array de objetos de Fabric.js.
 * @returns {Object} Un objeto con el listado de materiales desglosado.
 */
export function calculateMaterials(fabricObjects) {
  const materials = {
    cables: {},
    tubes: {},
    mechanisms: {},
  };

  fabricObjects.forEach(obj => {
    // --- Conteo de Mecanismos ---
    if (obj.isMechanism || obj.name === 'circuitBox') {
      const name = obj.name || 'Mecanismo Desconocido';
      materials.mechanisms[name] = (materials.mechanisms[name] || 0) + 1;
    }

    // --- Cálculo de Cables y Tubos ---
    if (obj.isWireGroup) {
      const lengthInPixels = obj.length || 0; // Asumimos que la longitud está almacenada en el grupo
      const lengthInMeters = lengthInPixels / 100; // Conversión simple: 100px = 1m
      const section = obj.wireSection;
      const circuitRule = Object.values(REBT_RULES).find(r => r.cable === section);
      if (!circuitRule) return;

      const tubeDiameter = circuitRule.tubo;

      // Sumar longitud al tubo correspondiente
      materials.tubes[tubeDiameter] = (materials.tubes[tubeDiameter] || 0) + lengthInMeters;

      // Sumar longitud a los tres tipos de cable (fase, neutro, tierra)
      const cablesForSection = materials.cables[section] || {
        [WIRE_COLORS.phase[0]]: 0,
        [WIRE_COLORS.neutral]: 0,
        [WIRE_COLORS.ground]: 0,
      };
      
      cablesForSection[WIRE_COLORS.phase[0]] += lengthInMeters;
      cablesForSection[WIRE_COLORS.neutral] += lengthInMeters;
      cablesForSection[WIRE_COLORS.ground] += lengthInMeters;
      materials.cables[section] = cablesForSection;
    }
  });

  // Aplicar factor de corrección y formatear la salida
  const formattedCables = Object.entries(materials.cables).flatMap(([section, colors]) => 
    Object.entries(colors).map(([color, length]) => ({
      section: `${section}mm²`,
      color: color,
      length: (length * CORRECTION_FACTOR).toFixed(2),
    }))
  );

  const formattedTubes = Object.entries(materials.tubes).map(([diameter, length]) => ({
    diameter: `${diameter}mm`,
    length: (length * CORRECTION_FACTOR).toFixed(2),
  }));

  const formattedMechanisms = Object.entries(materials.mechanisms).map(([name, count]) => ({
    name: name,
    count: count,
  }));

  return {
    cables: formattedCables,
    tubes: formattedTubes,
    mechanisms: formattedMechanisms,
  };
}
