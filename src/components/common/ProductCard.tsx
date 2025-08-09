import React from 'react';
import { ShoppingBag, Star, Leaf, Package } from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
  showSustainability?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showSustainability = true }) => {
  const { addToCart } = useApp();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.originalPrice && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">
            Sale
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2">
          <Leaf className="h-4 w-4 text-green-500" />
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-[#4A5568] text-sm line-clamp-2 group-hover:text-[#00A3A3] transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-400 ml-2">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs text-[#4A5568] font-medium">{product.rating}</span>
          </div>
        </div>

        <p className="text-xs text-gray-600 mb-3 line-clamp-2">{product.description}</p>

        {/* Sustainability Info */}
        {showSustainability && (
          <div className="mb-3 p-2 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-1 mb-1">
              <Package className="h-3 w-3 text-green-600" />
              <span className="text-xs font-medium text-green-700">
                {product.sustainability.carbonFootprint}
              </span>
            </div>
            <div className="flex space-x-2">
              {product.sustainability.ethicalSourced && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Ethical
                </span>
              )}
              {product.sustainability.recyclable && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Recyclable
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-[#00A3A3]">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-[#00A3A3] hover:bg-[#007A7A] text-white p-2 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00A3A3] focus:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>

        {/* Stock Status */}
        <div className="mt-2 flex items-center">
          <div className={`w-2 h-2 rounded-full mr-2 ${product.inStock ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span className="text-xs text-gray-600">
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;