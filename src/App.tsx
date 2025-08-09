import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/common/Header';
import ChatBot from './components/common/ChatBot';
import HeroSection from './components/home/HeroSection';
import PersonalizedRecommendations from './components/home/PersonalizedRecommendations';
import ProductCatalog from './components/products/ProductCatalog';
import SellerPortal from './components/sellers/SellerPortal';
import SustainabilityHub from './components/sustainability/SustainabilityHub';

const AppContent: React.FC = () => {
  const { currentView, cart, user } = useApp();

  const renderCurrentView = () => {
    switch (currentView) {
      case 'products':
        return <ProductCatalog />;
      case 'sellers':
        return <SellerPortal />;
      case 'sustainability':
        return <SustainabilityHub />;
      case 'cart':
        return (
          <div className="min-h-screen bg-[#F0F4F8] py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold text-[#4A5568] mb-8">Shopping Cart</h1>
              {cart.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <button
                    onClick={() => {}}
                    className="mt-4 bg-[#00A3A3] hover:bg-[#007A7A] text-white px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center space-x-4">
                      <img src={product.image} alt={product.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#4A5568]">{product.name}</h3>
                        <p className="text-[#00A3A3] font-bold">${product.price}</p>
                      </div>
                      <button className="text-red-500 hover:text-red-700 transition-colors duration-200">
                        Remove
                      </button>
                    </div>
                  ))}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center text-lg font-semibold text-[#4A5568]">
                      <span>Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
                      <button className="bg-[#00A3A3] hover:bg-[#007A7A] text-white px-8 py-3 rounded-lg transition-colors duration-200">
                        Checkout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="min-h-screen bg-[#F0F4F8] py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold text-[#4A5568] mb-8">User Profile</h1>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-[#00A3A3] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {user?.name?.[0] || 'U'}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-[#4A5568] mb-2">
                    {user?.name || 'Guest User'}
                  </h2>
                  <p className="text-gray-600 mb-6">{user?.email || 'guest@nexuscommerce.com'}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-[#F0F4F8] rounded-lg">
                      <div className="text-2xl font-bold text-[#00A3A3] mb-1">
                        {user?.sustainabilityScore || 85}
                      </div>
                      <div className="text-sm text-[#4A5568]">Sustainability Score</div>
                    </div>
                    <div className="text-center p-4 bg-[#F0F4F8] rounded-lg">
                      <div className="text-2xl font-bold text-[#00A3A3] mb-1">
                        {user?.purchaseHistory?.length || 0}
                      </div>
                      <div className="text-sm text-[#4A5568]">Orders Placed</div>
                    </div>
                    <div className="text-center p-4 bg-[#F0F4F8] rounded-lg">
                      <div className="text-2xl font-bold text-[#00A3A3] mb-1">2.5kg</div>
                      <div className="text-sm text-[#4A5568]">CO2 Saved</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <HeroSection />
            <PersonalizedRecommendations />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {renderCurrentView()}
      </main>
      <ChatBot />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;