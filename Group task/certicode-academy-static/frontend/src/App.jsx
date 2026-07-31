import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './login';
import Register from './register';
import Navbar from './navbar';
import Hero from './hero';
import UserDashboard from './userdashboard';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              <Navbar />
              <Hero />
            </>
          } 
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<UserDashboard />} />
      </Routes>
    </div>
  );
}

export default App;