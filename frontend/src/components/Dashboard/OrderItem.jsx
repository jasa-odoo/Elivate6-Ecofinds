import React from 'react';
import { ChevronRight } from 'lucide-react';

const OrderItem = ({ order }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 mb-3">
      <div>
        <h3 className="font-semibold text-gray-900">{order.id}</h3>
        <p className="text-lg font-bold text-gray-900">{order.amount}</p>
      </div>
      <ChevronRight className="text-gray-400" size={20} />
    </div>
  );
};

export default OrderItem;
