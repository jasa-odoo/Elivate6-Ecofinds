import React from 'react';

const OrderTabs = ({ activeTab, setActiveTab }) => {
  const tabs = ['New', 'Pending', 'Completed'];

  return (
    <div className="flex space-x-1 mb-4">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === tab 
              ? 'bg-gray-200 text-gray-900' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default OrderTabs;
