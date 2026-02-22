
import React, { useState, useEffect } from 'react';
import { REBT_RULES, WIRE_COLORS } from '../constants/rebt';

const WireToolbar = ({ onWireSelect, onCircuitSelect, onToggleDrawingMode }) => {
  const [selectedWireType, setSelectedWireType] = useState(null);

  useEffect(() => {
    // Set a default circuit selection when the component loads
    const defaultCircuit = Object.keys(REBT_RULES)[0];
    onCircuitSelect(defaultCircuit);
  }, [onCircuitSelect]);

  const handleWireButtonClick = (wireType) => {
    if (selectedWireType === wireType) {
      // If clicking the same button, stop drawing
      setSelectedWireType(null);
      onToggleDrawingMode(false);
    } else {
      setSelectedWireType(wireType);
      onWireSelect(wireType);
      onToggleDrawingMode(true);
    }
  };

  const handleCircuitSelect = (e) => {
    onCircuitSelect(e.target.value);
  };

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '10px',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      padding: '10px',
      borderRadius: '8px',
      zIndex: 1000,
    }}>
      <button 
        onClick={() => handleWireButtonClick('phase')} 
        style={{ 
          backgroundColor: WIRE_COLORS.phase[0], 
          color: 'white', 
          border: selectedWireType === 'phase' ? '2px solid #000' : 'none',
          padding: '10px 15px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Fase
      </button>
      <button 
        onClick={() => handleWireButtonClick('neutral')} 
        style={{ 
          backgroundColor: WIRE_COLORS.neutral, 
          color: 'white', 
          border: selectedWireType === 'neutral' ? '2px solid #000' : 'none',
          padding: '10px 15px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Neutro
      </button>
      <button 
        onClick={() => handleWireButtonClick('ground')} 
        style={{ 
          backgroundColor: WIRE_COLORS.ground, 
          color: 'white', 
          border: selectedWireType === 'ground' ? '2px solid #000' : 'none',
          padding: '10px 15px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Tierra
      </button>
      
      <select 
        onChange={handleCircuitSelect} 
        disabled={!selectedWireType} 
        style={{
          padding: '10px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          cursor: 'pointer'
        }}
      >
        {Object.keys(REBT_RULES).map(key => (
          <option key={key} value={key}>{`C${REBT_RULES[key].circuito.split(' ')[0]} - ${REBT_RULES[key].circuito}`}</option>
        ))}
      </select>
    </div>
  );
};

export default WireToolbar;
