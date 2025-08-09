import React from 'react';
import { Search, ShoppingBag, User, MessageCircle, Leaf } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Header: React.FC = () => {
  const { cart, setCurrentView, setIsChatOpen, currentView, user } = useApp();

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'sellers', label: 'For Sellers' }
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setCurrentView('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#00A3A3] to-[#007A7A] rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#4A5568] group-hover:text-[#00A3A3] transition-colors duration-200">
                Nexus
              </h1>
              <p className="text-xs text-gray-500 -mt-1">Commerce</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentView === item.id
                    ? 'bg-[#00A3A3] text-white shadow-md'
                    : 'text-[#4A5568] hover:text-[#00A3A3] hover:bg-[#F0F4F8]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button 
              onClick={() => setCurrentView('search')}
              className="p-2 rounded-lg text-[#4A5568] hover:text-[#00A3A3] hover:bg-[#F0F4F8] transition-all duration-200"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Chat */}
            <button 
              onClick={() => setIsChatOpen(true)}
              className="p-2 rounded-lg text-[#4A5568] hover:text-[#00A3A3] hover:bg-[#F0F4F8] transition-all duration-200 relative"
            >
              <MessageCircle className="h-5 w-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#00A3A3] rounded-full animate-pulse"></div>
            </button>

            {/* Cart */}
            <button 
              onClick={() => setCurrentView('cart')}
              className="p-2 rounded-lg text-[#4A5568] hover:text-[#00A3A3] hover:bg-[#F0F4F8] transition-all duration-200 relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#00A3A3] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {cart.length}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button 
              onClick={() => setCurrentView('profile')}
              className="p-2 rounded-lg text-[#4A5568] hover:text-[#00A3A3] hover:bg-[#F0F4F8] transition-all duration-200"
            >
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;