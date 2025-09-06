import React from 'react';
import { Search } from 'lucide-react';

const Header = () => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
        </div>
      </div>
      
      <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center">
  <span className="text-white font-semibold">👨🏻</span>
</div>

    </div>
  );
};

export default Header;
