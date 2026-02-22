
import React, { useState, useRef } from 'react';
import { BarChart3, Moon, Sun, ChevronsRight, Eraser, DraftingCompass, PencilRuler, Plus, Trash2, Cable, Lightbulb, ToggleLeft, Socket } from 'lucide-react';
import CanvasEditor from '../src/components/CanvasEditor';
import BottomSheet from '../src/components/BottomSheet';
import BillOfMaterials from '../src/components/BillOfMaterials';
import { calculateMaterials } from '../src/utils/MaterialCalculator';
import LateralToolbar from '../src/components/LateralToolbar';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isToolbarOpen, setIsToolbarOpen] = useState(true);
  const [isBomOpen, setIsBomOpen] = useState(false);
  const [bom, setBom] = useState({ cables: [], tubes: [], mechanisms: [] });
  const canvasRef = useRef(null);
  const canvasContainerRef = useRef(null);

  const handleToggleTheme = () => setDarkMode(!darkMode);
  const handleToggleToolbar = () => setIsToolbarOpen(!isToolbarOpen);
  
  const handleAddElement = (type, options = {}) => {
    if (canvasRef.current) {
      canvasRef.current.addElement(type, options);
    }
  };

  const handleClearCanvas = () => {
    if (canvasRef.current) {
      canvasRef.current.clearCanvas();
    }
  };

  const handleGenerateBom = () => {
    if (canvasRef.current) {
      const objects = canvasRef.current.getObjects();
      const calculatedBom = calculateMaterials(objects);
      setBom(calculatedBom);
      setIsBomOpen(true);
    }
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} font-sans`}>
      <div className="h-screen w-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-3 border-b border-light-border dark:border-dark-border z-20 bg-light-card dark:bg-dark-card shadow-sm">
          <div className="flex items-center gap-3">
            <DraftingCompass size={28} className="text-blue-500" />
            <h1 className="text-xl font-bold">Esquemas Eléctricos MK</h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handleToggleTheme} className="p-2 rounded-lg hover:bg-light-background dark:hover:bg-dark-background">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={handleGenerateBom} className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-semibold flex items-center gap-2">
              <BarChart3 size={20} />
              <span>Listado de Materiales</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow relative" ref={canvasContainerRef}>
          <LateralToolbar onAddElement={handleAddElement} />
          <CanvasEditor ref={canvasRef} darkMode={darkMode} />
        </main>

        {/* Floating Toolbar */}
        <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ${isToolbarOpen ? 'w-auto' : 'w-16'}`}>
          <div className="flex items-center justify-center bg-light-card/70 dark:bg-dark-card/70 backdrop-blur-lg rounded-2xl shadow-lg border border-light-border dark:border-dark-border overflow-hidden">
            <button onClick={handleToggleToolbar} className="p-4">
              <ChevronsRight size={24} className={`transition-transform duration-300 ${isToolbarOpen ? '' : 'rotate-180'}`} />
            </button>
            <div className={`flex items-center gap-2 transition-all duration-300 pr-4 ${isToolbarOpen ? 'max-w-screen-xl' : 'max-w-0'}`}>
              <button onClick={() => handleAddElement('wall')} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background">Wall</button>
              <button onClick={() => handleAddElement('wire', { section: 2.5, color: '#FF5733' })} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background">Wire</button>
              <button onClick={() => handleAddElement('enchufe', { name: 'Enchufe' })} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background"><Socket/></button>
              <button onClick={() => handleAddElement('laser', { name: 'Laser' })} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background"><Lightbulb /></button>
              <button onClick={() => handleAddElement('ruler', { name: 'Ruler' })} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background"><PencilRuler /></button>
              <button onClick={handleClearCanvas} className="p-3 rounded-lg hover:bg-light-background dark:hover:bg-dark-background"><Eraser /></button>
            </div>
          </div>
        </div>

        {/* Bill of Materials Bottom Sheet */}
        <BottomSheet isOpen={isBomOpen} onClose={() => setIsBomOpen(false)} title="Listado de Materiales">
           {canvasContainerRef.current && <BillOfMaterials bom={bom} canvasElement={canvasContainerRef.current} />}
        </BottomSheet>

      </div>
    </div>
  );
}

export default App;
