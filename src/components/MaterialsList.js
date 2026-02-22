
import React from 'react';

const MaterialsList = ({ materials }) => {
  return (
    <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Lista de Materiales</h2>
      
      {/* Desglose de Cables */}
      <div>
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Cables:</h3>
        <ul className="space-y-1 text-sm">
          {Object.entries(materials.cables).map(([color, length]) => (
            <li key={color} className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">{`Cable ${color.charAt(0).toUpperCase() + color.slice(1)}:`}</span>
              <span className="font-medium text-gray-800 dark:text-white">{`${length.toFixed(2)} metros`}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Desglose de Mecanismos */}
      <div className="mt-4">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Mecanismos:</h3>
        <ul className="space-y-1 text-sm">
          {Object.entries(materials.mechanisms).map(([name, count]) => (
            <li key={name} className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">{`${name.replace(/-/g, ' ').charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ')}:`}</span>
              <span className="font-medium text-gray-800 dark:text-white">{`${count} unidades`}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MaterialsList;
