import React, { useState } from 'react'; // <--- Kailangan may useState
import Navbar from './navbar';
import LeftNavbar from './leftnavbar';
import UserProgress from './userprogress';
import Roadmaps from './roadmaps';
import DefaultUserView from './defaultview';
import Courses from './courses'
function UserDashboard({ isLoggedIn, setIsLoggedIn, userName, userRole }) {
  // Dito natin mina-manage kung anong tab ang active ngayon (default is 'learning')
  const [activeTab, setActiveTab] = useState('learning');

  return (
    <div className="min-h-screen w-full bg-white flex flex-col font-sans overflow-hidden">
      
      <Navbar 
        isLoggedIn={isLoggedIn} 
        userName={userName} 
        userRole={userRole} 
        onLogout={() => setIsLoggedIn(false)} 
        onLogin={() => setIsLoggedIn(true)} 
      />

      <div className="flex flex-1 flex-col lg:flex-row bg-[#F8F9FA] overflow-hidden">
        
        {/* Ipinapasa natin sina activeTab at setActiveTab papuntang LeftNavbar */}
        <LeftNavbar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 sm:p-10 flex flex-col overflow-y-auto">
          
          {activeTab === 'learning' && <UserProgress userName={userName} setActiveTab={setActiveTab} />}
          {activeTab === 'roadmaps' && <Roadmaps userName={userName} />}
          {activeTab === 'courses' && <Courses userName={userName} />}
          {activeTab !== 'learning' && activeTab !== 'roadmaps' && (
            <DefaultUserView userName={userName} />
          )}

        </main>

      </div>

    </div>
  );
}

export default UserDashboard;