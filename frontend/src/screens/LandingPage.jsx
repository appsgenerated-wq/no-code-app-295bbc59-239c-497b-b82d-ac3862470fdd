import React from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  const handleDemoLogin = () => {
    // Use admin credentials for the demo login
    onLogin('admin@manifest.build', 'admin');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">FoodieApp</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Discover, create, and share your favorite recipes. A complete application powered by the Manifest backend.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={handleDemoLogin}
            className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Try Demo
          </button>
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-900 transition duration-300 shadow-lg"
          >
            Admin Panel
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
