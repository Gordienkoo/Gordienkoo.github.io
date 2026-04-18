// src/components/MobileMenu.jsx
import React from 'react';
import './MobileMenu.css';

const MobileMenu = ({ onClose }) => {
  const menuItems = [
    { id: 'about', label: 'О КЛУБЕ' },
    { id: 'team', label: 'СОСТАВ КОМАНДЫ' },
    { id: 'council', label: 'ПОПЕЧИТЕЛЬСКИЙ СОВЕТ' },
    { id: 'partners', label: 'ПАРТНЁРЫ' },
  ];

  return (
    <div className="mobile-menu-overlay" onClick={onClose}>
      <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
        {/* <button className="menu-close" onClick={onClose}>×</button> */}
        <nav className="menu-nav">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="menu-item"
              onClick={onClose}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileMenu;