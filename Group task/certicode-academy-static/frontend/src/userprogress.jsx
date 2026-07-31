//------------------------------------------------------
// this userprogress.jsx will be used for recording users progresses
//    then will be shown in the userdashboard.jsx 
//      the default dashboard will be hidden 
//------------------------------------------------------

import React from 'react';
import Creativity2 from './assets/Creativity2.svg';

function UserProgress({ userName, setActiveTab }) {
  return (
    <div className="w-full max-w-[970px] flex flex-col gap-6 pb-10">
      
      {/* Header Greeting Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#F39C38] uppercase tracking-wider mb-1">LEARNING DASHBOARD</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-black">
            Good morning, {userName}!
          </h1>
        </div>
        <button onClick={() => setActiveTab && setActiveTab('roadmaps')} className="bg-[#F39C38] hover:bg-[#e08b28] text-white font-medium px-5 py-2.5 rounded-xl transition shadow-sm text-sm cursor-pointer whitespace-nowrap self-start sm:self-auto">
          Continue Learning
        </button>
      </div>

      {/* Top Grid: Continue Learning + Your Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Continue Learning Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="absolute right-[-10px] bottom-[-10px] opacity-15 pointer-events-none w-40 h-40 flex items-center justify-center">
            <img src={Creativity2} alt="Creativity Illustration" className="w-full h-full object-contain" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-[#F39C38] uppercase tracking-wider">CONTINUE LEARNING</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FEEBD0] rounded-xl flex items-center justify-center font-bold text-[#F39C38] text-lg">
                JS
              </div>
              <div>
                <h3 className="font-bold text-lg text-black">JavaScript Fundamentals</h3>
                <p className="text-xs text-gray-500">Module 4 • Function & Scope</p>
              </div>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-3">
              <div className="bg-green-500 h-full rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-100 relative z-10">
            <span>⏱️ Last lesson: JavaScript Test - Part 3.</span>
            <span className="font-semibold text-black">68%</span>
          </div>
        </div>

        {/* Your Progress Card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-bold text-sm text-black">Your Progress</h4>
            <span onClick={() => setActiveTab && setActiveTab('roadmaps')} className="text-xs text-[#F39C38] cursor-pointer font-medium hover:underline">View all stats ›</span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600 text-xs">🎯 Overall completion</span>
              <span className="font-bold text-xs text-black">48%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600 text-xs">📦 Modules completed</span>
              <span className="font-bold text-xs text-black">3/5</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600 text-xs">🔥 Current streak</span>
              <span className="font-bold text-xs text-black">9 days</span>
            </div>
          </div>
        </div>

      </div>

      {/* Middle Grid: Recent Activity + Learning Path */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Activity */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-sm text-black">Recent Activity</h4>
            <span onClick={() => setActiveTab && setActiveTab('roadmaps')} className="text-xs text-[#F39C38] cursor-pointer font-medium hover:underline">View all activity ›</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold text-black">CSS Flex test</p>
                <p className="text-gray-400">Quiz completed</p>
              </div>
              <span className="text-gray-500 font-medium">Yesterday</span>
            </div>
            <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold text-black">HTML Foundations</p>
                <p className="text-gray-400">Lesson completed</p>
              </div>
              <span className="text-gray-500 font-medium">3 days ago</span>
            </div>
            <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold text-black">JavaScript Variables</p>
                <p className="text-gray-400">Lesson completed</p>
              </div>
              <span className="text-gray-500 font-medium">4 days ago</span>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-sm text-black">Learning path</h4>
            <span onClick={() => setActiveTab && setActiveTab('roadmaps')} className="text-xs text-[#F39C38] cursor-pointer font-medium hover:underline">View full roadmap ›</span>
          </div>
          <div className="flex justify-between items-center pt-4 px-2">
            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xs mb-1">✓</div>
              <span className="text-xs font-semibold text-black">HTML</span>
              <span className="text-[10px] text-gray-400">Complete</span>
            </div>
            <div className="flex-1 h-0.5 bg-green-500 mx-1"></div>
            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xs mb-1">✓</div>
              <span className="text-xs font-semibold text-black">CSS</span>
              <span className="text-[10px] text-gray-400">Complete</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#F39C38] mx-1"></div>
            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-full bg-[#F39C38] text-white flex items-center justify-center font-bold text-xs mb-1">3</div>
              <span className="text-xs font-semibold text-black">JavaScript</span>
              <span className="text-[10px] text-[#F39C38]">In Progress</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200 mx-1"></div>
            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-xs mb-1">4</div>
              <span className="text-xs font-semibold text-gray-400">React</span>
              <span className="text-[10px] text-gray-400">Locked</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Section: My Courses */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
        <h4 className="font-bold text-sm text-black mb-4">My Courses</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-100 bg-gray-50 rounded-2xl">
            <p className="font-bold text-sm text-black mb-1">Full Stack Developer</p>
            <p className="text-xs text-gray-500 mb-3">2 modules • 42 lessons</p>
            <div className="w-full bg-gray-200 h-1.5 rounded-full">
              <div className="bg-[#F39C38] h-full rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
          <div className="p-4 border border-gray-100 bg-gray-50 rounded-2xl">
            <p className="font-bold text-sm text-black mb-1">Backend Developer</p>
            <p className="text-xs text-gray-500 mb-3">5 modules • 42 lessons</p>
            <div className="w-full bg-gray-200 h-1.5 rounded-full">
              <div className="bg-[#F39C38] h-full rounded-full" style={{ width: '15%' }}></div>
            </div>
          </div>
          <div className="p-4 border border-gray-100 bg-gray-50 rounded-2xl">
            <p className="font-bold text-sm text-black mb-1">Front-end Developer</p>
            <p className="text-xs text-gray-500 mb-3">6 modules • 27 lessons</p>
            <div className="w-full bg-gray-200 h-1.5 rounded-full">
              <div className="bg-[#F39C38] h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default UserProgress;