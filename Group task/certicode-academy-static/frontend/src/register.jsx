import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './Navbar';
import CertiImg from './assets/Frame 105.svg';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    /* 1. Flex column para saluhin si Navbar sa itaas at i-center ang form sa ibaba */
    <div className="min-h-screen w-full bg-white flex flex-col font-sans">
      
      {/* 2. Sticky Navbar sa taas */}
      {/* 2. Sticky Navbar sa taas */}
      <Navbar />

      {/* 3. Main Form Container sa ibaba */}
      <div className="flex-1 flex items-center justify-center p-3 sm:p-6">
        
        {/* Outer Frame */}
        <div className="max-w-[1200px] w-full min-h-[740px] bg-white rounded-none p-4 sm:p-8 lg:py-[56px] lg:px-[64px] flex items-center justify-center box-border shrink-0">
          
          {/* Inner Card Container */}
          <div className="w-full min-h-[600px] rounded-none border border-gray-200 overflow-hidden flex flex-col md:flex-row">
            
            {/* Left Illustration Panel */}
            <div className="w-full md:w-[55%] h-56 md:h-auto bg-white relative flex items-center justify-center overflow-hidden">
              <img 
                src={CertiImg} 
                alt="Certicode Illustration" 
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Right Form Panel */}
            <div className="w-full md:w-[45%] h-full bg-white flex flex-col justify-center px-6 sm:px-12 py-8 my-auto">
              
              <h1 className="text-[19px] sm:text-[22px] lg:text-[25px] font-bold text-gray-900 text-center mb-6 sm:mb-8 tracking-tight whitespace-nowrap">
                Get Started on CertiCode Academy
              </h1>

              <form className="space-y-4" onSubmit={handleRegisterSubmit}>
                
                {/* Email / Mobile Field */}
                <div>
                  <input
                    type="text"
                    placeholder="Email or mobile number"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-400 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-gray-900 text-sm"
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-400 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-gray-900 text-sm pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 focus:outline-none cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12c1.274 4.057 5.065 7 9.542 7 4.477 0 8.268-2.943 9.542-7-1.274-4.057-5.064-7-9.542-7-4.477 0-8.268 2.943-9.542 7z" />
                      <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
                    </svg>
                  </button>
                </div>

                {/* Confirm Password Field */}
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm password"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-400 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-gray-900 text-sm pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 focus:outline-none cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12c1.274 4.057 5.065 7 9.542 7 4.477 0 8.268-2.943 9.542-7-1.274-4.057-5.064-7-9.542-7-4.477 0-8.268 2.943-9.542 7z" />
                      <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
                    </svg>
                  </button>
                </div>

                {/* Terms & Conditions Checkbox */}
                <div className="flex items-center justify-center gap-2 pt-2 text-xs sm:text-sm text-gray-800">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-4 h-4 rounded-full border-gray-400 text-[#F39C38] focus:ring-[#F39C38] cursor-pointer"
                  />
                  <label htmlFor="terms" className="cursor-pointer">
                    I agree with the{' '}
                    <a href="#terms" className="text-[#F39C38] font-medium hover:underline">
                      Terms & Condition
                    </a>
                  </label>
                </div>

                {/* Already have an account */}
                <div className="text-center text-xs sm:text-sm text-gray-700">
                  already have an account?{' '}
                  <Link to="/login" className="font-semibold text-gray-500 hover:text-gray-900 hover:underline">
                    Login
                  </Link>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#F39C38] hover:bg-[#e08b28] text-white font-bold py-3.5 rounded-xl transition-all shadow-sm hover:shadow active:scale-[0.98] mt-2 flex items-center justify-center gap-2"
                  >
                    Submit
                  </button>
                </div>

              </form>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default Register;