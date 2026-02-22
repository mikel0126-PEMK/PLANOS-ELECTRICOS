
import { REBT_RULES } from '../constants/rebt';

export const ValidationManager = {
  validateConnection: (element, wire) => {
    if (!element || !wire) return true;

    const circuitRule = REBT_RULES[element.circuit];
    if (!circuitRule) return true;

    // Validar sección del cable
    if (wire.wireSection < circuitRule.cable) {
      console.warn(`Alerta de Validación: El cable de sección ${wire.wireSection}mm² es insuficiente para el circuito ${element.circuit} (${circuitRule.name}), que requiere ${circuitRule.cable}mm².`);
      return false; // Indica que la validación ha fallado
    }

    // Otras validaciones (color, etc.) pueden ir aquí

    return true; // Conexión válida
  },

  highlightError: (fabricCanvas, element) => {
    if (element) {
        element.set('stroke', 'red');
        element.set('strokeWidth', 3);
        fabricCanvas.renderAll();

        setTimeout(() => {
            element.set('stroke', 'black');
            element.set('strokeWidth', 1);
            fabricCanvas.renderAll();
        }, 2000); // El resaltado dura 2 segundos
    }
  }
};
