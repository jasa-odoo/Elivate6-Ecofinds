import React, { useState } from 'react';
import OrderTabs from './OrderTabs';
import OrderItem from './OrderItem';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('New');
  
  const orders = [
    { id: 'Order #1234', amount: '$150' },
    { id: 'Order #1235', amount: '$220' },
    { id: 'Order #1236', amount: '$95' },
  ];

  return (
    <div className=" rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Orders</h2>
      
      <OrderTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div>
        {orders.map(order => (
          <OrderItem key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;
