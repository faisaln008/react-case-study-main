import React from 'react';
import { Bell } from 'lucide-react';

/**
 * Header component
 * Displays application branding, notifications, and user avatar
 */
export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            ProductsUp
          </h1>
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              className="text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg p-1.5 transition-colors"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm sm:text-base font-semibold"
              role="img"
              aria-label="User avatar"
            >
              JD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

