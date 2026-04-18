import React, { useState } from 'react';
import './PlayerCard.css';

const PlayerCard = ({ number, surname, name, position, faculty, year, color, photo1, photo2 }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div 
    className="player-card"
    style={{ backgroundColor: color }}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}>
      <div className="card-image">
        <img
          src={isHovered ? photo2 : photo1}
          alt={`${surname} ${name}`}
          className="player-photo"
        />
      </div>
      <div className="card-footer">
        <div className="player-info">
          <div className="player-name">{surname}</div>
          <div className="player-name">{name}</div>
          <div className="player-details">
            {position}<br />
            {faculty}<br />
            {year}
          </div>
        </div>
        <div className="player-number" style={{ backgroundColor: color }}>{number}</div>
      </div>
    </div>
  );
};

export default PlayerCard;