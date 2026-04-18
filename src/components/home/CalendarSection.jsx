import React from 'react';
import './CalendarSection.css';

const CalendarSection = () => {
  return (
    <section className="calendar-section">
      <h2 className="section-title">КАЛЕНДАРЬ ИГР</h2>
      <div className="calendar-grid">
        {/* Заглушка — потом заменим на реальные матчи */}
        <div className="match-card">
          <div className="match-date">15 апреля</div>
          <div className="match-vs">
            <span>СОЛЯРИС</span> vs <span>ВЕГА</span>
          </div>
          <div className="match-place">ДС «Юность»</div>
        </div>
        <div className="match-card">
          <div className="match-date">22 апреля</div>
          <div className="match-vs">
            <span>РИГЕЛЬ</span> vs <span>СИРИУС</span>
          </div>
          <div className="match-place">ДС «Спартак»</div>
        </div>
      </div>
    </section>
  );
};

export default CalendarSection;