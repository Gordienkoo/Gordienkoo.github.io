import React, { useState } from 'react';
import './PositionFilter.css';

const PositionFilter = ({ onPositionChange }) => {
  const positions = [
    'ВСЕ',
    'СВЯЗУЮЩИЙ',
    'ДИАГОНАЛЬНЫЙ',
    'ЛИБЕРО',
    'ЦЕНТРАЛЬНЫЙ БЛОКИРУЮЩИЙ',
    'ДОИГРОВЩИК'
  ];

  const [activePosition, setActivePosition] = useState('ВСЕ');

  const handlePositionClick = (pos) => {
    setActivePosition(pos);
    onPositionChange?.(pos);
  };

  return (
    <div className="position-filter">
      {positions.map((pos) => (
        <button
          key={pos}
          className={`pos-btn ${activePosition === pos ? 'active' : ''}`}
          onClick={() => handlePositionClick(pos)}
        >
          {pos}
        </button>
      ))}
    </div>
  );
};

export default PositionFilter;