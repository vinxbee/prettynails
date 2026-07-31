import React, { useState } from 'react';

function Roadmaps({ userName }) {
  // State para ma-toggle ang pagbukas/pagsara ng mga dropdown ng bawat module
  const [openModules, setOpenModules] = useState({
    1: true,
    2: true,
    3: true,
    4: true, // Naka-open default para makita mo agad si Module 4
    5: false,
  });

  const toggleModule = (moduleNum) => {
    setOpenModules(prev => ({
      ...prev,
      [moduleNum]: !prev[moduleNum]
    }));
  };

  return (
    <div className="w-full max-w-[970px] flex flex-col gap-6">
      
      {/* Top Header Section */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#F39C38] uppercase tracking-wider block mb-1">
              YOUR CAREER PATH
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-black mb-1">
              Front-end Developer
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              A practical sequence from browser foundations to production-ready applications.
            </p>
          </div>

          {/* Progress Badge */}
          <div className="bg-orange-50 border border-[#FEEBD0] px-5 py-3 rounded-2xl flex flex-col items-center sm:items-end justify-center">
            <span className="text-lg font-extrabold text-[#F39C38]">68 % Complete</span>
            <span className="text-[11px] text-gray-500 font-medium">3 of 5 modules</span>
          </div>
        </div>

        {/* Progress Bar Line */}
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div className="bg-[#21A365] h-full rounded-full" style={{ width: '68%' }}></div>
        </div>
      </div>

      {/* Roadmap Content Container */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        
        {/* Status Legend */}
        <div className="flex items-center gap-6 text-xs font-semibold text-gray-600 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#F39C38] inline-block"></span>
            <span>In progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-300 inline-block"></span>
            <span>Locked</span>
          </div>
        </div>

        {/* Tree Roadmap Structure */}
        <div className="relative pl-6 sm:pl-10 flex flex-col gap-6">
          
          {/* Centered Vertical Connecting Line */}
          <div className="absolute left-[30px] sm:left-[452.45px] top-4 bottom-4 w-0.5 bg-gray-300 -z-0"></div>

          {/* ----------------- MODULE 1 ----------------- */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500 ring-4 ring-white"></span>
                <span className="font-bold text-sm text-black">Module: 1 HTML Foundations</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 font-medium">5 of 5</span>
                <button 
                  onClick={() => toggleModule(1)} 
                  className="focus:outline-none p-1 cursor-pointer"
                >
                  <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openModules[1] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {openModules[1] && (
              <div className="flex flex-col gap-2 items-center">
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">HTML Test pt.1</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">HTML Test pt.2</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            )}
          </div>

          {/* ----------------- MODULE 2 ----------------- */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500 ring-4 ring-white"></span>
                <span className="font-bold text-sm text-black">Module: 2 CSS Layout & Responsive Design</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 font-medium">7 of 7</span>
                <button onClick={() => toggleModule(2)} className="focus:outline-none p-1 cursor-pointer">
                  <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openModules[2] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {openModules[2] && (
              <div className="flex flex-col gap-2 items-center">
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">CSS Test pt.1</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">CSS Test pt.2</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            )}
          </div>

          {/* ----------------- MODULE 3 ----------------- */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500 ring-4 ring-white"></span>
                <span className="font-bold text-sm text-black">Module: 3 JavaScript Fundamentals</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#F39C38] font-bold">5 of 5</span>
                <button onClick={() => toggleModule(3)} className="focus:outline-none p-1 cursor-pointer">
                  <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openModules[3] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {openModules[3] && (
              <div className="flex flex-col gap-2 items-center">
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">JavaScript Test pt.1</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">JavaScript Test pt.2</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F39C38]"></span>
                    <span className="font-medium text-gray-700">JavaScript Test pt.3</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            )}
          </div>

          {/* ----------------- MODULE 4 (React - May laman mula React Introduction hanggang React Assessment) ----------------- */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#2F80ED] ring-4 ring-white"></span>
                <span className="font-bold text-sm text-black">Module: 4 React Components & State</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 font-medium">5 of 5</span>
                <button onClick={() => toggleModule(4)} className="focus:outline-none p-1 cursor-pointer">
                  <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openModules[4] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Sub-lessons na naka-center pag pinindot ang dropdown */}
            {openModules[4] && (
              <div className="flex flex-col gap-2 items-center">
                
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="font-medium text-gray-700">React Introduction</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-[10px]">↗</span>
                </div>

                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2F80ED]"></span>
                    <span className="font-medium text-gray-700">Hooks</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-[10px]">↗</span>
                </div>

                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                    <span className="font-medium text-gray-400">Components</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-[10px]">↗</span>
                </div>

                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                    <span className="font-medium text-gray-400">Props</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-[10px]">↗</span>
                </div>

                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                    <span className="font-medium text-gray-400">React Assessment</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-[10px]">↗</span>
                </div>

              </div>
            )}
          </div>

          {/* ----------------- MODULE 5 ----------------- */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-gray-300 ring-4 ring-white"></span>
                <span className="font-bold text-sm text-gray-500">Module: 5 Next.js Production Patterns</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 font-medium">1 of 5</span>
                <button onClick={() => toggleModule(5)} className="focus:outline-none p-1 cursor-pointer">
                  <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openModules[5] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {openModules[5] && (
              <div className="flex flex-col gap-2 items-center">
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                    <span className="font-medium text-gray-400">Next.js Test pt.1</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
                <div className="w-full max-w-[92%] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                    <span className="font-medium text-gray-400">Next.js Test pt.2</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            )}
          </div>

          {/* ----------------- FINAL: Certificate of Completion ----------------- */}
          <div className="relative z-10">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-gray-300 ring-4 ring-white"></span>
                <span className="font-bold text-sm text-gray-400">Final: Certificate of Completion</span>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Roadmaps;