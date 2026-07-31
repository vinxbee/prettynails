import React, { useState } from 'react';

function Courses() {
  // --- MOCK DATA PARA SA COURSES ---
  const roleCourses = [
    { title: 'DevOps', details: '5 modules • 35 lessons' },
    { title: 'Data Analyst', details: '6 modules • 38 lessons' },
    { title: 'AI Engineer', details: '10 modules • 50 lessons' },
    { title: 'Data Engineer', details: '8 modules • 42 lessons' },
    { title: 'IOS Developer', details: '5 modules • 30 lessons' },
    { title: 'Android Developer', details: '6 modules • 33 lessons' },
    { title: 'Cyber Security', details: '9 modules • 55 lessons' },
    { title: 'Quality Assurance', details: '4 modules • 20 lessons' },
  ];

  const skillCourses = [
    { title: 'UX Research', details: '3 modules • 29 lessons' },
    { title: 'Mongo DB', details: '9 modules • 49 lessons' },
    { title: 'PHP', details: '6 modules • 50 lessons' },
    { title: 'Linux', details: '6 modules • 45 lessons' },
    { title: 'Java', details: '9 modules • 51 lessons' },
    { title: 'UI Design', details: '5 modules • 25 lessons' },
    { title: 'TypeScript', details: '12 modules • 73 lessons' },
    { title: 'WordPress', details: '5 modules • 33 lessons' },
    { title: 'HTML', details: '5 modules • 23 lessons' },
    { title: 'CSS', details: '7 modules • 42 lessons' },
    { title: 'Docker', details: '11 modules • 42 lessons' },
    { title: 'Figma', details: '4 modules • 20 lessons' },
  ];

  // --- SUB-COMPONENTS ---
  const CourseCard = ({ course }) => {
    const [isBookmarked, setIsBookmarked] = useState(false);
  
    return (
      <article className="w-full flex flex-col justify-between gap-3 p-5 bg-[#F9F9F9] rounded-2xl border border-gray-200 shadow-sm hover:border-[#F39C38] transition-all">
        <div className="flex items-start justify-between w-full gap-2">
          <h3 className="font-bold text-black text-base">{course.title}</h3>
          {/* Bookmark Icon Button */}
          <button 
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="text-gray-400 hover:text-[#F39C38] transition-colors cursor-pointer p-1"
            aria-label="Bookmark course"
          >
            <svg 
              className="w-4 h-4" 
              fill={isBookmarked ? "#F39C38" : "none"} 
              stroke="currentColor" 
              strokeWidth="1.8" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
        <p className="text-gray-500 text-xs font-medium">{course.details}</p>
      </article>
    );
  };
  
  const CourseGroup = ({ title, courses }) => {
    const [isExpanded, setIsExpanded] = useState(false);
  
    // I-adjust ang limit kung kailangan, ang Figma screenshot ay nagpapakita ng max 8 na naka-display initially.
    const initialLimit = 8; 
    const displayedCourses = isExpanded ? courses : courses.slice(0, initialLimit);
  
    return (
      <div className="flex flex-col gap-4 w-full">
        {/* Group Header with Line */}
        <div className="flex items-center gap-3 w-full">
          <h3 className="font-bold text-gray-800 text-lg whitespace-nowrap">{title}</h3>
          <div className="flex-1 h-[1px] bg-gray-200" />
        </div>
  
        {/* Grid of Courses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {displayedCourses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>
  
        {/* Show More / Show Less Button */}
        {courses.length > initialLimit && (
          <div className="relative flex items-center justify-center my-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-gray-300 rounded-full text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-xs cursor-pointer"
            >
              {isExpanded ? "Show less" : "Show more"}
              <svg 
                className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="w-full max-w-[970px] flex flex-col gap-8 pb-10">
      
      {/* Single Main Container para sa Header at Courses */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col gap-10">
        
        {/* Header Section (Dating nasa labas, nasa loob na ngayon) */}
        <div className="flex flex-col gap-3">
          <span className="font-bold text-xs uppercase tracking-wider text-[#F39C38]">Career / Skill Catalog</span>
          <h2 className="font-bold text-2xl sm:text-3xl text-black max-w-[750px]">Explore every role path and find the work you want to grow into.</h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-[700px]">
            Each roadmap combines learning resources, practical checkpoints, and a shared picture of what great work looks like at Certicode.
          </p>
        </div>

        {/* Courses Catalog Sections */}
        <div className="flex flex-col gap-10">
          <CourseGroup title="Role based Courses" courses={roleCourses} />
          <CourseGroup title="Skill based Courses" courses={skillCourses} />
        </div>

      </div>

    </div>
  );
}

export default Courses;