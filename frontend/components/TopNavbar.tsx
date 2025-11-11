'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { FiBell, FiMessageCircle, FiHelpCircle, FiLogOut, FiUser } from 'react-icons/fi';

const TopNavbar = () => {
  const { logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showChat, setShowChat] = useState(false);

  return (
    <nav className="fixed top-0 right-0 left-64 bg-white shadow-md px-6 py-4 flex justify-end items-center z-30">
      <div className="flex items-center space-x-4">
        <button 
          className="text-gray-600 hover:text-gray-900 transition-colors relative"
          title="Notifications"
        >
          <FiBell className="text-xl" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="relative">
          <button 
            className="text-gray-600 hover:text-gray-900 transition-colors"
            title="Chat Support"
            onMouseEnter={() => setShowChat(true)}
            onMouseLeave={() => setShowChat(false)}
          >
            <FiMessageCircle className="text-xl" />
          </button>
          {showChat && (
            <div 
              className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg p-4 z-20 border border-gray-200"
              onMouseEnter={() => setShowChat(true)}
              onMouseLeave={() => setShowChat(false)}
            >
              <h4 className="font-semibold text-gray-800 mb-2">Chat Support</h4>
              <p className="text-sm text-gray-600 mb-3">Need help? Our support team is here for you.</p>
              <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                Start Chat
              </button>
            </div>
          )}
        </div>
        <button 
          className="text-gray-600 hover:text-gray-900 transition-colors"
          title="FAQ / Help"
        >
          <FiHelpCircle className="text-xl" />
        </button>
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white">
              JD
            </div>
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
              <a
                href="#"
                className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <FiUser className="text-base" />
                <span>Profile</span>
              </a>
              <button
                onClick={logout}
                className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <FiLogOut className="text-base" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
        <button
          onClick={logout}
          className="text-gray-600 hover:text-gray-900 transition-colors"
          title="Logout"
        >
          <FiLogOut className="text-xl" />
        </button>
      </div>
    </nav>
  );
};

export default TopNavbar;

