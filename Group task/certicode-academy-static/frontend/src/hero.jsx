import React, { useState } from 'react';
import HeroImage from './assets/Heroimage.svg';
import TeamCodingImage from './assets/TeamCoding1.svg';
import group2 from './assets/group2.svg';
import logoImage from './assets/Logo.svg';
import facebook from './assets/Facebook.svg';
import instagram from './assets/Instagram.svg';
import twitter from './assets/Twitter.svg';
import linkedIn from './assets/LinkedIn.svg';

// --- DATA ARRAYS ---
const roleCourses = [
  { title: "DevOps", details: "8 modules 57 lessons" },
  { title: "Data Analyst", details: "6 modules 35 lessons" },
  { title: "AI Engineer", details: "10 modules 50 lessons" },
  { title: "Data Engineer", details: "9 modules 42 lessons" },
  { title: "IOS Developer", details: "5 modules 30 lessons" },
  { title: "Android Developer", details: "6 modules 33 lessons" },
  { title: "Cyber Security", details: "9 modules 55 lessons" },
  { title: "Quality Assurance", details: "4 modules 29 lessons" },
];

const skillCourses = [
  { title: "UX Research", details: "5 modules 29 lessons" },
  { title: "Mongo DB", details: "9 modules 49 lessons" },
  { title: "PHP", details: "8 modules 53 lessons" },
  { title: "Linux", details: "6 modules 45 lessons" },
  { title: "Java", details: "9 modules 51 lessons" },
  { title: "UI Design", details: "4 modules 25 lessons" },
  { title: "TypeScript", details: "12 modules 73 lessons" },
  { title: "WordPress", details: "5 modules 33 lessons" },
  { title: "HTML", details: "6 modules 23 lessons" },
  { title: "CSS", details: "7 modules 42 lessons" },
  { title: "Docker", details: "11 modules 42 lessons" },
  { title: "Figma", details: "4 modules 20 lessons" },
];

const features = [
  { title: "Structured Learning", subtitle: "Clear material, context, and outcomes for every milestone." },
  { title: "Visible progress", subtitle: "Know what’s done, what’s next, and where to get support." },
  { title: "Role readiness", subtitle: "Practice the skills Certicode teams actually use." }
];

const faqs = [
  { question: "1. What is Certicode Academy?", answer: "Certicode Academy is an online learning platform designed to help learners build practical technology skills through structured courses, interactive lessons, and real-world projects." },
  { question: "2. Do I need prior programming experience?", answer: "No, you don't necessarily need prior experience. We offer beginner-friendly paths that guide you from the absolute basics up to industry-standard proficiency." },
  { question: "3. Can I learn at my own pace?", answer: "Yes! Our platform allows you to access learning materials and complete milestones completely at your own pace, anytime and anywhere." },
  { question: "4. Will I receive a certificate after completing a course?", answer: "Yes, you will receive a recognized certificate of completion for every milestone or path you successfully finish." }
];

const footerNavigation = [
  { title: "Learning", links: [{ label: "Courses", href: "/courses" }, { label: "Learning Paths", href: "/learning-paths" }, { label: "Certificates", href: "/certificates" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Careers", href: "/careers" }, { label: "Instructors", href: "/instructors" }] },
  { title: "Resources", links: [{ label: "Blog", href: "/blog" }, { label: "Documentation", href: "/documentation" }, { label: "Community", href: "/community" }] },
  { title: "Support", links: [{ label: "Help Center", href: "/help-center" }, { label: "Contact", href: "/contact" }, { label: "FAQ", href: "/faq" }] },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/", image: instagram },
  { label: "Facebook", href: "https://www.facebook.com/", image: facebook },
  { label: "Twitter", href: "https://twitter.com/", image: twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/", image: linkedIn },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

// --- SUB-COMPONENTS FOR CLEANLINESS ---
const CourseCard = ({ course }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <article className="w-full flex flex-col justify-between gap-3 p-5 bg-[#F6F6F6] rounded-2xl border border-[#D5D5D5] shadow-sm">
      <div className="flex items-start justify-between w-full">
        <h3 className="font-bold text-black text-lg">{course.title}</h3>
        {/* Bookmark Icon Button */}
        {/* Bookmark Icon Button */}
      <button 
          onClick={() => setIsBookmarked(!isBookmarked)}
          className="text-gray-500 hover:text-[#ff9924] transition-colors cursor-pointer p-1 focus:outline-none"
          aria-label="Bookmark course"
          >
        <svg 
          className="w-5 h-5" 
          fill={isBookmarked ? "#ff9924" : "none"} 
          stroke={isBookmarked ? "#ff9924" : "currentColor"} 
          strokeWidth="1.8" 
          viewBox="0 0 24 24"
        >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </button>
      </div>
      <p className="text-gray-500 text-sm">{course.details}</p>
      <div className="w-full h-1.5 bg-[#DDDDDD] rounded-full mt-1" />
    </article>
  );
};

const CourseGroup = ({ title, courses }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const initialLimit = 4;
  const displayedCourses = isExpanded ? courses : courses.slice(0, initialLimit);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center gap-3 w-full">
        <h3 className="font-semibold text-gray-800 text-[20px] whitespace-nowrap">{title}</h3>
        <div className="flex-1 h-[2px] bg-[#CFCFCF]" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {displayedCourses.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>

      {/* Show More / Show Less Button with thicker divider line */}
      {courses.length > initialLimit && (
        <div className="relative flex items-center justify-center my-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-[#CFCFCF]" />
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-[#BCBCBC] rounded-full text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm cursor-pointer"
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

// --- MAIN HERO COMPONENT ---
import { useNavigate, Link } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-full overflow-hidden bg-[#EBECEE]">
      
      {/* 1. HERO SECTION */}
      <section className="w-full pt-[60px] md:pt-[100px] pb-[40px] md:pb-[60px] flex flex-col items-center">
        <div className="w-full max-w-[1200px] px-4 sm:px-8 lg:px-[64px] flex flex-col items-center text-center gap-5">
          <h1 className="max-w-[718px] font-bold text-[26px] sm:text-[32px] leading-tight text-gray-900">
            Build the skills that move your career forward.
          </h1>
          <p className="max-w-[678px] text-sm sm:text-base text-[#808080]">
            Explore role and skill based learning paths, track real progress, and gain the technical confidence to take your next step at Certicode.
          </p>
          <button onClick={() => navigate('/dashboard')} className="mt-2 px-6 py-3 bg-[#ff9924] rounded-lg text-white font-semibold hover:opacity-90 transition-all shadow-sm cursor-pointer">
            Browse Learning Paths
          </button>
          
          <div className="max-w-[700px] h-[200px] sm:h-[243px] mt-10">
            <img src={HeroImage} alt="Hero Illustration" className="w-full h-full object-contain" />
          </div>
        </div>
      </section>

      {/* 2. LEARNING FEATURES SECTION */}
      <section className="w-full bg-black py-16 md:py-20 flex flex-col items-center text-white">
        <div className="w-full max-w-[1200px] px-4 sm:px-8 lg:px-[64px] flex flex-col gap-8">
          <h2 className="font-semibold text-2xl">Everything you need to keep moving.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-[#DCDBDA] text-black rounded-xl p-5 flex flex-col justify-between shadow-sm">
                <h3 className="font-semibold text-xl">{feature.title}</h3>
                <p className="mt-2 text-gray-800 text-sm sm:text-base">{feature.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CAREER & SKILL PATH CATALOGUE SECTION */}
      <section className="w-full py-16 px-4 sm:px-8 lg:px-[64px] flex flex-col items-center bg-white">
        <div className="w-full max-w-[1200px] flex flex-col gap-12">
          
          {/* Main Catalog Header */}
          <div className="flex flex-col gap-2">
            <span className="font-bold text-xs uppercase tracking-wider text-[#ff9924]">Career / Skill Catalog</span>
            <h2 className="font-bold text-3xl sm:text-4xl text-black">Explore every role path and find the work you want to grow into.</h2>
            <p className="text-gray-500 text-sm sm:text-base max-w-[600px] mt-1">
              Each roadmap combines learning resources, practical checkpoints, and a shared picture of what great work looks like at Certicode.
            </p>
          </div>

          <CourseGroup title="Role based Courses" courses={roleCourses} />
          <CourseGroup title="Skill based Courses" courses={skillCourses} />
        </div>
      </section>

      {/* 4. ABOUT US SECTION */}
      <section className="w-full py-16 px-4 sm:px-8 lg:px-[64px] flex flex-col items-center bg-[#EBECEE]">
        <div className="w-full max-w-[1200px] flex flex-col gap-4">
          <span className="font-bold text-xs uppercase tracking-wider text-[#ff9924]">About Us</span>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-[560px] flex flex-col gap-4">
              <h2 className="font-bold text-2xl sm:text-3xl text-black">Empowering Learners Through Knowledge</h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                At Certicode, we provide expert-led seminars designed to help you gain valuable skills and certifications. Our platform allows you to learn at your own pace, anywhere and anytime. Whether you're looking to upskill, switch careers, or just expand your knowledge, we are here to guide you with quality educational content and recognized certifications.
              </p>
            </div>
            <div className="w-full max-w-[420px] h-[340px]">
              <img src={TeamCodingImage} alt="Team Coding" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ'S SECTION */}
      <section className="w-full py-14 px-4 sm:px-16 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-6">
          <h2 className="font-semibold text-2xl sm:text-3xl text-black text-center">
            Frequently Asked <span className="text-[#ff9924]">Questions</span> (FAQs)
          </h2>
          <div className="w-full max-w-[748px] flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="py-5 border-b border-[#808080]">
                  <div onClick={() => toggleFaq(index)} className="flex items-center justify-between cursor-pointer">
                    <h3 className="font-semibold text-lg text-gray-700">{faq.question}</h3>
                    <button className="text-xl font-bold text-gray-600">{isOpen ? '✕' : '+'}</button>
                  </div>
                  {isOpen && <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="w-full flex flex-col items-center justify-center py-16 px-4 bg-white">
        <div className="max-w-[750px] flex flex-col items-center text-center gap-5">
          <h2 className="font-bold text-black text-2xl sm:text-3xl">Take the next step toward your tech career.</h2>
          <p className="text-gray-600 text-sm sm:text-base">Start learning today and build the confidence to create, solve, and grow.</p>
          <button onClick={() => navigate('/register')} className="px-6 py-3 bg-[#ff9924] rounded-xl text-white font-semibold cursor-pointer shadow-sm hover:opacity-90">
            Start Learning
          </button>
          <img src={group2} alt="CTA Illustration" className="max-w-[478px] h-auto object-contain mt-6" />
        </div>
      </section>

      {/* 7. FOOTER SECTION */}
      <footer className="flex flex-col items-center justify-end gap-8 pt-14 pb-10 px-6 sm:px-16 bg-black text-white w-full">
        <div className="w-full max-w-[1080px] flex flex-col gap-12 items-center">
          <div className="flex flex-col sm:flex-row justify-between items-center w-full gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-[55px] h-[55px] bg-white rounded-full flex items-center justify-center">
                <img src={logoImage} alt="Logo" className="w-[38px] h-[43px] object-contain" />
              </div>
              <span className="font-['Lexend'] font-bold text-lg sm:text-xl leading-7 text-white">
                Certicode Academy
              </span>
            </Link>
            <p className="text-gray-300 text-sm sm:text-base text-center sm:text-left max-w-[445px]">
              Learn practical tech skills through structured courses, hands-on projects, and self-paced learning.
            </p>
          </div>

          <nav className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            {footerNavigation.map((section) => (
              <div key={section.title} className="flex flex-col gap-2">
                <h2 className="text-gray-300 font-normal text-base">{section.title}</h2>
                {section.links.map((link) => (
                  <Link key={link.label} to="/dashboard" className="text-gray-400 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>

          <div className="w-full h-px bg-gray-800" />

          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="w-6 h-6">
                  <img src={social.image} alt={social.label} className="w-full h-full object-contain" />
                </a>
              ))}
            </div>
            <p className="text-gray-400 text-xs sm:text-sm">© 2026 Certicode Academy. All rights reserved.</p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {legalLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-gray-400 hover:text-white text-xs sm:text-sm">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}