import React from 'react';

const ProductItem = ({ product }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 mb-3">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
          {product.emoji}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{product.name}</h3>
          <p className="text-lg font-bold text-gray-900">{product.price}</p>
        </div>
      </div>
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(product.status)}`}>
        {product.status}
      </span>
    </div>
  );
};

export default ProductItem;
