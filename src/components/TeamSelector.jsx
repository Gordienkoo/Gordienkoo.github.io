import React, { useState } from 'react';
import './TeamSelector.css';

const TeamSelector = ({ onTeamChange }) => {
  const teams = ['СОЛЯРИС', 'ВЕГА', 'РИГЕЛЬ', 'СИРИУС'];
  const [activeTeam, setActiveTeam] = useState(teams[0]);

  const handleTeamClick = (team) => {
    setActiveTeam(team);
    onTeamChange?.(team);
  };

  return (
    <div className="team-selector">
      {teams.map((team) => (
        <button
          key={team}
          className={`team-btn ${activeTeam === team ? 'active' : ''}`}
          onClick={() => handleTeamClick(team)}
        >
          {team}
        </button>
      ))}
    </div>
  );
};

export default TeamSelector;