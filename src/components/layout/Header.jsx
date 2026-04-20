import React from 'react';
import logo from '../../assets/ipl_t20_logo_navbar.svg';

const Header = ({ currentScreen, setCurrentScreen }) => {
  const API_KEY = 'b21b66cd-5c65-44bf-8f81-5de29b4e681c';
  return (
    <header className="bg-blue-600 text-white py-2 px-10">
      <div className="container mx-auto flex justify-between items-center">
        <svg width="90" height="56" viewBox="0 0 90 56" role="img" xmlns="http://www.w3.org/2000/svg">
          <title>IPL</title>
          <text x="45" y="42" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#d4a017" letter-spacing="4">IPL</text>
        </svg>
        <nav>
          <ul className="flex gap-4 list-none m-0 p-0">
            <li
              role="button"
              tabIndex={0}
              onClick={() => setCurrentScreen('home')}
              onKeyDown={(event) => event.key === 'Enter' && setCurrentScreen('home')}
              className={`cursor-pointer font-medium rounded-md px-4 py-2 transition bg-transparent ${
                currentScreen === 'home' ? 'text-amber-500' : 'text-white hover:text-amber-500'
              }`}
            >
              Home
            </li>
            <li
              role="button"
              tabIndex={0}
              onClick={() => setCurrentScreen('ai-insights')}
              onKeyDown={(event) => event.key === 'Enter' && setCurrentScreen('ai-insights')}
              className={`cursor-pointer font-medium rounded-md px-4 py-2 transition ${
                currentScreen === 'ai-insights' ? 'text-amber-500' : 'text-white hover:text-amber-500'
              }`}
            >
              AI Hub
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;