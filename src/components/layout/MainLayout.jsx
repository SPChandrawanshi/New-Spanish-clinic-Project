import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Auto-collapse sidebar on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 lg:flex-shrink-0 ${sidebarOpen ? 'w-64' : 'w-20 hidden lg:block'}`}>
            <Sidebar isOpen={sidebarOpen} />
        </div>
        
        {/* Main Content */}
        <div className="flex flex-col flex-1 w-0 overflow-hidden">
            <Header toggleSidebar={toggleSidebar} isSidebarOpen={sidebarOpen} />
            <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
                <div className="py-6 px-4 sm:px-6 lg:px-8">
                     <Outlet />
                </div>
            </main>
        </div>
        
        {/* Overlay for mobile */}
        {sidebarOpen && (
            <div 
                className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
            ></div>
        )}

    </div>
  );
};

export default MainLayout;
