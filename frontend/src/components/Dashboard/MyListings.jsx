import React from 'react';
import ProductItem from './ProductItem';
import { Plus } from 'lucide-react';

const MyListings = () => {
  const products = [
    { id: 1, name: 'Vintage Camera', price: '$350', status: 'Active', emoji: '📷' },
    { id: 2, name: 'Wooden Chair', price: '$120', status: 'Sold', emoji: '🪑' },
    { id: 3, name: 'Mountain Bike', price: '$800', status: 'Expired', emoji: '🚴' },
  ];

  return (
    <div className=" rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
        <button className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
          <Plus size={20} />
          <span className="font-medium">Post New Product</span>
        </button>
      </div>
      
      <div>
        {products.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default MyListings;
