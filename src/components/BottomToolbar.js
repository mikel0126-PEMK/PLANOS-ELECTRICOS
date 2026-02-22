
import React, { useState } from 'react';
import { Home, Zap, HardDrive, DraftingCompass } from 'lucide-react';

const BottomToolbar = ({ onAddElement }) => {
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = {
    estructura: {
      icon: <DraftingCompass size={22} />, 
      label: 'Estructura',
      items: [
        { id: 'wall', label: 'Pared', action: () => onAddElement('wall') },
        { id: 'door', label: 'Puerta', action: () => onAddElement('door') },
      ],
    },
    cuadro: {
      icon: <HardDrive size={22} />, 
      label: 'Cuadro',
      items: [
        { id: 'circuitBox', label: 'CGMP', action: () => onAddElement('circuitBox') },
      ],
    },
    mecanismos: {
      icon: <Zap size={22} />, 
      label: 'Mecanismos',
      items: [
        { id: 'enchufe', label: 'Enchufe', action: () => onAddElement('enchufe') },
        { id: 'interruptor', label: 'Interruptor', action: () => onAddElement('interruptor') },
        { id: 'luz', label: 'Punto de Luz', action: () => onAddElement('luz') },
      ],
    },
    cableado: {
      icon: <Home size={22} />, 
      label: 'Cableado',
      items: [
        { id: 'wire_1.5', label: '1.5mm²', action: () => onAddElement('wire', { section: 1.5, color: 'brown' }) },
        { id: 'wire_2.5', label: '2.5mm²', action: () => onAddElement('wire', { section: 2.5, color: 'lightblue' }) },
        { id: 'wire_6', label: '6mm²', action: () => onAddElement('wire', { section: 6, color: 'green-yellow' }) },
      ],
    },
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-2 bg-light-card/70 dark:bg-dark-card/70 backdrop-blur-lg border border-light-border dark:border-transparent rounded-xl shadow-soft">
        {Object.entries(categories).map(([key, { icon, label }]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(activeCategory === key ? null : key)}
            className={`w-14 h-14 flex flex-col items-center justify-center rounded-lg transition-colors ${activeCategory === key ? 'bg-light-accent text-white' : 'hover:bg-light-border dark:hover:bg-dark-background'}`}>
            {icon}
            <span className="text-xs font-light mt-1">{label}</span>
          </button>
        ))}
      </div>

      {activeCategory && (
        <div className="absolute bottom-full mb-3 w-full bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-xl border border-light-border dark:border-transparent rounded-xl p-3 shadow-soft">
          <div className="grid grid-cols-3 gap-2">
            {categories[activeCategory].items.map(({ id, label, action }) => (
              <button key={id} onClick={action} className="py-2 px-3 text-sm font-semibold bg-light-background dark:bg-dark-background rounded-lg hover:bg-light-accent hover:text-white transition-colors">
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BottomToolbar;
