import React, { useState, useEffect, useRef } from 'react';

const CanvasEditor = () => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [backgroundImage, setBackgroundImage] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (backgroundImage) {
        const scale = Math.min(
          canvas.width / backgroundImage.width,
          canvas.height / backgroundImage.height
        );
        const x = (canvas.width / 2) - (backgroundImage.width / 2) * scale;
        const y = (canvas.height / 2) - (backgroundImage.height / 2) * scale;
        ctx.drawImage(
          backgroundImage, 
          x, y, 
          backgroundImage.width * scale, 
          backgroundImage.height * scale
        );
      }
    };

    window.addEventListener('resize', draw);
    draw();

    return () => window.removeEventListener('resize', draw);
  }, [backgroundImage]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => setBackgroundImage(img);
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#e5e7eb' }}>
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <button
          onClick={() => fileInputRef.current.click()}
          style={{
            padding: '10px 20px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          Cargar Plano
        </button>
      </div>
      <canvas
        ref={canvasRef}
        style={{ display: 'block' }}
      />
    </div>
  );
};

export default CanvasEditor;