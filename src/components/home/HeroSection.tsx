import React from 'react';
import { ArrowRight, Sparkles, Leaf, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const HeroSection: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#F0F4F8] via-white to-[#F0F4F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#00A3A3] font-medium text-sm">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered Commerce Platform</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#4A5568] leading-tight">
                Shop Smarter,
                <span className="block text-[#00A3A3]">Live Greener</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Experience the future of e-commerce with AI-powered personalization, 
                sustainable products, and intelligent recommendations tailored just for you.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-[#00A3A3]/10 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-[#00A3A3]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#4A5568]">AI Personalization</h3>
                  <p className="text-sm text-gray-600">Tailored just for you</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#4A5568]">Sustainable Choice</h3>
                  <p className="text-sm text-gray-600">Eco-friendly products</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setCurrentView('products')}
                className="group bg-[#00A3A3] hover:bg-[#007A7A] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button
                onClick={() => setCurrentView('sustainability')}
                className="group border-2 border-[#00A3A3] text-[#00A3A3] hover:bg-[#00A3A3] hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Learn About Sustainability
              </button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sustainable Fashion"
                  className="w-full h-48 object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
                />
                <img
                  src="https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Eco-friendly Products"
                  className="w-full h-32 object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Smart Technology"
                  className="w-full h-32 object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
                />
                <img
                  src="https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Fitness & Health"
                  className="w-full h-48 object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-[#00A3A3] to-[#007A7A] rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300A3A3' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
    </div>
  );
};

export default HeroSection;