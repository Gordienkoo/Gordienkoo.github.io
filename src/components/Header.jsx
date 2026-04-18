// src/components/Header.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MobileMenu from './MobileMenu';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Если не на главной — клик по логотипу ведёт на /
  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="header">
      {/* Левая часть: текст + красная полоса */}
      <div className="logo-text-block" onClick={handleLogoClick} role="button" tabIndex={0}>
        <div className="logo-vertical-line"></div>
        <div className="logo-text-wrapper">
          <div className="logo-text">СТУДЕНЧЕСКАЯ</div>
          <div className="logo-text">ВОЛЕЙБОЛЬНАЯ</div>
          <div className="logo-text">ЛИГА</div>
        </div>
      </div>

      {/* Центральная часть: логотип + бургер */}
      <div className="header-center">
        <div className="center-icons">
          <button
            className="logo-btn"
            onClick={handleLogoClick}
            aria-label="На главную"
            type="button"
          >
            <img
              src="/logoNotStars.png"
              alt="Логотип Гала-лиги"
              className="logo-img"
            />
          </button>

          <button
            className="hamburger-btn"
            onClick={toggleMenu}
            aria-label="Открыть меню"
            type="button"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Модальное меню */}
      {isMenuOpen && <MobileMenu onClose={toggleMenu} />}
    </header>
  );
};

export default Header;




// import React from 'react';
// import './Header.css';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
//   return (
//     <header className="header">
//         <div className="logo">
//             <div className="logo-text">СТУДЕНЧЕСКАЯ ВОЛЕЙБОЛЬНАЯ ЛИГА</div>
//         </div>
        
//         <div className="header-content">
//             <div className="menu-icon">
//             <div className="logoNotStart">
//                 <img src="/logoNotStars.png" alt="Логотип лиги" className="logo-img" />
//             </div>
//             <div className="hamburger">☰</div>
//         </div>

//         {/* Бургер для мобильных */}
//         <button className="hamburger" onClick={toggleMenu} aria-label="Меню">
//           <span className="hamburger-line"></span>
//           <span className="hamburger-line"></span>
//           <span className="hamburger-line"></span>
//         </button>

//         {/* Модальное меню */}
//         {isMenuOpen && <MobileMenu onClose={toggleMenu} />}
//       </header>
//   );
// };

// export default Header;