import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from './assets/Logo.svg';
import searchLogo from './assets/search.svg';

function Navbar({ isLoggedIn, userName, userRole, onLogout, onLogin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Helper function para sigurado tayong babalik sa hero
  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Main Container */}
      <div className="w-full h-[70px] sm:h-[64px] flex items-center justify-between px-4 sm:px-8 lg:px-[60px] relative">
        
        {/* Left Side: Logo + Brand Name */}
        <div className="flex items-center gap-[12px]">
          <div className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] flex-shrink-0">
            {/* Logo Button redirected to hero */}
            <button 
              type="button" 
              onClick={handleLogoClick}
              className="w-full h-full p-0 bg-transparent border-none cursor-pointer focus:outline-none flex items-center justify-center"
              title="Go to Home"
            >
              <img 
                src={Logo} 
                alt="Certicode Logo" 
                className="w-full h-full object-contain" 
              />
            </button>
          </div>

          <span 
            onClick={handleLogoClick}
            className="font-['Lexend'] font-bold text-[16px] sm:text-[18px] leading-[23px] text-gray-900 whitespace-nowrap cursor-pointer hover:opacity-80 transition"
          >
            Certicode Academy
          </span>
        </div>

        {/* Desktop Search Bar Container */}
        <div className="hidden md:flex flex-1 max-w-[558px] mx-4 h-[40px] lg:h-[44px] items-center bg-[#EBECEE] rounded-full overflow-hidden border border-gray-300 relative">
          <input 
            type="text" 
            placeholder="what do you want to learn?" 
            className="w-full h-full bg-transparent pl-[20px] lg:pl-[24px] pr-[55px] font-['Inter'] font-normal text-[14px] lg:text-[15px] text-gray-800 placeholder:text-gray-400 focus:outline-none"
          />
          <button 
            type="button"
            className="absolute right-[4px] top-1/2 -translate-y-1/2 w-[32px] h-[32px] lg:w-[36px] lg:h-[36px] bg-[#ff9924] rounded-full flex items-center justify-center shadow-sm transition-all hover:opacity-90 cursor-pointer"
          >
            <div className="w-[16px] h-[16px] lg:w-[18px] lg:h-[18px] flex items-center justify-center">
              <img 
                src={searchLogo} 
                alt="search logo" 
                className="w-full h-full object-contain filter brightness-0 invert" 
              />
            </div>
          </button>
        </div>

        {/* Desktop Right Side: Conditional Auth Button or User Profile Badge */}
        <div className="hidden md:flex items-center flex-shrink-0">
          {isLoggedIn ? (
            <div 
              onClick={onLogout}
              className="flex items-center space-x-2 bg-[#FEEBC8] px-4 h-[36px] rounded-full text-sm font-medium text-[#7B4B18] cursor-pointer hover:bg-[#fde2a9] transition"
              title="Click to Logout"
            >
              <span className="font-['Figtree'] font-semibold text-[13px]">{userName} - {userRole}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          ) : (
            <button 
              type="button" 
              onClick={() => {
                if (onLogin) onLogin();
                navigate('/login');
              }}
              className="px-[16px] h-[36px] bg-[#ffdbb3] rounded-full flex items-center justify-center transition-all hover:opacity-90 cursor-pointer"
            >
              <span className="font-['Figtree'] font-semibold text-[13px] leading-[16px] text-[#ff9924] whitespace-nowrap">
                Login / Signup
              </span>
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-4 shadow-lg">
          {/* Mobile Search Bar */}
          <div className="w-full h-[40px] flex items-center bg-[#EBECEE] rounded-full overflow-hidden border border-gray-300 relative">
            <input 
              type="text" 
              placeholder="what do you want to learn?" 
              className="w-full h-full bg-transparent pl-[16px] pr-[50px] font-['Inter'] font-normal text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none"
            />
            <button 
              type="button"
              className="absolute right-[4px] top-1/2 -translate-y-1/2 w-[32px] h-[32px] bg-[#ff9924] rounded-full flex items-center justify-center shadow-sm cursor-pointer"
            >
              <div className="w-[16px] h-[16px] flex items-center justify-center">
                <img 
                  src={searchLogo} 
                  alt="search logo" 
                  className="w-full h-full object-contain filter brightness-0 invert" 
                />
              </div>
            </button>
          </div>

          {/* Mobile Auth Button */}
          {isLoggedIn ? (
            <div 
              onClick={() => {
                setMobileMenuOpen(false);
                if (onLogout) onLogout();
              }}
              className="w-full py-2.5 bg-[#FEEBC8] rounded-full flex items-center justify-center transition-all cursor-pointer text-[#7B4B18] font-semibold text-[14px]"
            >
              <span>{userName} - {userRole} (Logout)</span>
            </div>
          ) : (
            <button 
              type="button" 
              onClick={() => {
                setMobileMenuOpen(false);
                if (onLogin) onLogin();
                navigate('/login');
              }}
              className="w-full py-2.5 bg-[#ffdbb3] rounded-full flex items-center justify-center transition-all cursor-pointer"
            >
              <span className="font-['Figtree'] font-semibold text-[14px] text-[#ff9924]">
                Login / Signup
              </span>
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;