import React from 'react';
import bookOpen from './assets/book-open.svg';
import trendingUp from './assets/trending-up.svg';
import codeSandBox from './assets/codesandbox.svg';
import File from './assets/file.svg';
import User from './assets/user.svg';

function LeftNavbar({ activeTab, setActiveTab }) {

  const navItems = [
    { id: 'learning', label: 'My Learning', icon: bookOpen },
    { id: 'roadmaps', label: 'Roadmaps', icon: trendingUp },
    { id: 'courses', label: 'Courses', icon: codeSandBox },
    { id: 'certificates', label: 'Certificates', icon: File },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="w-full lg:w-64 bg-white border-r border-gray-200 p-4 flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-1 overflow-x-auto">
      {navItems.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition whitespace-nowrap cursor-pointer ${
              isActive 
                ? 'bg-[#FEEBC8] text-[#C67C14]' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-black'
            }`}
          >
            <span className="flex items-center gap-3">
              <img 
                src={tab.icon} 
                alt={tab.label} 
                className={`w-5 h-5 transition ${
                  isActive ? 'text-[#C67C14]' : 'opacity-60'
                }`}
                style={isActive ? { filter: 'invert(52%) sepia(58%) saturate(700%) hue-rotate(350deg) brightness(90%) contrast(95%)' } : {}}
              />
              {tab.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}

export default LeftNavbar;