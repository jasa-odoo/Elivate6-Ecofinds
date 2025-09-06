import React, { useState } from 'react';
import Sidebar from '../components/Dashboard/Sidebar.jsx';
import Header from '../components/Dashboard/Header.jsx';
import MyListings from '../components/Dashboard/MyListings.jsx';
import Orders from '../components/Dashboard/Orders.jsx';
import Messages from '../components/Dashboard/Messages.jsx';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('products');

  const renderContent = () => {
    switch (activeSection) {
      case 'products': return <MyListings />;
      case 'orders': return <Orders />;
      case 'messages': return <Messages />;
      default: return <MyListings />;
    }
  };

  return (
    <div className="flex min-h-screen ">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <div className="flex-1 p-8">
        <Header />
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
