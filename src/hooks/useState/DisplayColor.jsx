import React, { useState } from 'react';

export default function ColorPalette() {
  const [color, setColor] = useState('#808080');

  const predefinedColors = [
    '#EF4444',
    '#3B82F6',
    '#22C55E',
    '#EAB308',
    '#A855F7',
  ];

  const changeColor = () => {
    const randomIndex = Math.floor(Math.random() * predefinedColors.length);
    setColor(predefinedColors[randomIndex]);
  };

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
        backgroundColor: '#F3F4F6',
      
        fontFamily: 'sans-serif'
      }}
    >
      <h2 
        style={{
          fontSize: '30px',
          fontWeight: 'bold',
          color: '#1F2937',
          marginBottom: '24px',
          textAlign: 'center'
        }}
      >
        Click the Box to Change Color
      </h2>

      <div
        style={{
          width: '192px',
          height: '192px',
          borderRadius: '8px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          transitionProperty: 'background-color',
          transitionDuration: '300ms',
          cursor: 'pointer',
          backgroundColor: color,
        }}
        onClick={changeColor}
      ></div>
    </div>
  );
}