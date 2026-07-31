import React from 'react';
import Creativity2 from './assets/Creativity2.svg';

function DefaultUserView({ userName }) {
  return (
    <div className="w-full max-w-[970px] flex flex-col gap-6">
      
      {/* Header Section para sa ibang tabs / default view */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#F39C38] uppercase tracking-wider mb-1">LEARNING DASHBOARD</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-black">
            Good morning, {userName}!
          </h1>
        </div>
        <button className="bg-[#F39C38] hover:bg-[#e08b28] text-white font-medium px-5 py-2.5 rounded-xl transition shadow-sm text-sm cursor-pointer whitespace-nowrap self-start sm:self-auto">
          Explore Courses
        </button>
      </div>

      {/* Card Content */}
      <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[180px]">
        <div className="relative z-10 max-w-[70%]">
          <h3 className="font-bold text-lg text-black mb-2">
            Your learning journey starts here.
          </h3>
          <p className="text-sm text-gray-500">
            Explore our courses and roadmap to start learning today.
          </p>
        </div>

        <div className="absolute right-6 bottom-4 w-30 h-30 flex items-center justify-center pointer-events-none opacity-90">
          <img src={Creativity2} alt="orange box illustration" className="w-full h-full object-contain" />
        </div>
      </div>

    </div>
  );
}

export default DefaultUserView;