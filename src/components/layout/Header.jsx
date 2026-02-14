import React, { useState } from 'react';
import { Menu, Bell, Search, User, ChevronDown } from 'lucide-react';

const Header = ({ toggleSidebar, isSidebarOpen }) => {
  const [isSearchCreate, setIsSearchCreate] = useState(false);

  return (
    <header 
      className={`bg-white h-16 border-b border-gray-200 flex items-center justify-between px-4 fixed top-0 right-0 z-40 transition-all duration-300 ${
        isSidebarOpen ? 'left-64' : 'left-20'
      }`}
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 focus:outline-none"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden md:flex items-center relative w-64 lg:w-96">
          <Search className="absolute left-3 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar pacientes, facturas, médicos..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-50 relative text-gray-600">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>

        <button className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium text-sm border border-blue-200">
            DR
          </div>
          <span className="text-sm font-medium text-gray-700 hidden md:block">Dr. David Rodriguez</span>
          <ChevronDown size={16} className="text-gray-400 hidden md:block" />
        </button>
      </div>
    </header>
  );
};

export default Header;
