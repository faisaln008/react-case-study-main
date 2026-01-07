import React from 'react';
import { Package, Info } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

/**
 * Sidebar navigation component
 * Provides main application navigation
 */
const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const navItems: NavItem[] = [
    { 
      id: 'products', 
      label: 'Products', 
      icon: <Package className="w-5 h-5" /> 
    },
    { 
      id: 'about', 
      label: 'About Case Study', 
      icon: <Info className="w-5 h-5" /> 
    },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold">Dashboard</span>
        </div>
        <nav className="space-y-2" role="navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                currentPage === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;

