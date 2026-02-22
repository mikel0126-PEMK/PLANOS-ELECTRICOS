
import React from 'react';

const LateralToolbar = ({ onAddElement }) => {
  const buttonStyle = {
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#3B82F6',
    color: 'white',
    fontSize: '24px',
    border: 'none',
    cursor: 'pointer',
  };

  return (
    <div style={{
      position: 'absolute',
      top: '100px',
      left: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      zIndex: 1000,
    }}>
      <button style={buttonStyle} onClick={() => onAddElement('enchufe')} title="Enchufe">🔌</button>
      <button style={buttonStyle} onClick={() => onAddElement('punto-de-luz')} title="Punto de Luz">💡</button>
      <button style={buttonStyle} onClick={() => onAddElement('interruptor')} title="Interruptor">🔘</button>
    </div>
  );
};

export default LateralToolbar;
