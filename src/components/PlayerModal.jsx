import React from 'react';
import './PlayerModal.css';

const PlayerModal = ({ player, onClose }) => {
  if (!player) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={onClose}>×</button>
            <div className="modal-header" style={{ backgroundColor: player.color }}>
                <h2>{player.surname} {player.name}</h2>
                <p>#{player.number} • {player.position}</p>
            </div>
            <div className="modal-body">
                <div className="modal-info">
                    <p><strong>Команда:</strong> {player.team}</p>
                    <p><strong>Факультет:</strong> {player.faculty}</p>
                    <p><strong>Год рождения:</strong> {player.year}</p>
                </div>
                <div className="modal-photo">
                    <img
                        src={player.photo1}
                        alt={`${player.surname} ${player.name}`}
                        className="modal-player-photo"
                    />
                </div>
            </div>
        </div>
    </div>
  );
};

export default PlayerModal;