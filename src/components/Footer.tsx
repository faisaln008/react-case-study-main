import React from 'react';

/**
 * Footer component
 * Displays copyright and quick links
 */
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <p>© 2025 ProductHub. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <a 
              href="#" 
              className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

