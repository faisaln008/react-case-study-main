import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Products from './pages/Products';
import About from './pages/About';
import Header from './components/Header';
import Footer from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';

/**
 * Main application component
 * Manages routing between Products and About pages
 * Uses client-side navigation without React Router for simplicity
 * Wrapped with ErrorBoundary for robust error handling
 */
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'products' | 'about'>('products');

  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-gray-100">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />

          <main className="flex-1 overflow-y-auto">
            <ErrorBoundary onReset={() => setCurrentPage('products')}>
              {currentPage === 'products' && <Products />}
              {currentPage === 'about' && <About />}
            </ErrorBoundary>
          </main>

          <Footer />
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default App;

