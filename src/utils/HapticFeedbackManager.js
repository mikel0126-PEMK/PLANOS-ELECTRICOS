
// src/utils/HapticFeedbackManager.js

export const HapticFeedbackManager = {
  /**
   * Activa una vibración corta si el navegador lo soporta.
   * @param {number} duration - La duración de la vibración en milisegundos.
   */
  vibrate: (duration = 50) => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(duration);
    }
  },
};
