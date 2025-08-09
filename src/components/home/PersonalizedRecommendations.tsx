import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { aiService } from '../../services/aiService';
import { mockUser } from '../../data/mockData';
import ProductCard from '../common/ProductCard';
import { useApp } from '../../context/AppContext';

const PersonalizedRecommendations: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { setCurrentView } = useApp();

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const products = await aiService.getPersonalizedRecommendations(mockUser.preferences);
        setRecommendations(products);
      } catch (error) {
        console.error('Error loading recommendations:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 text-[#00A3A3] font-medium text-sm mb-4">
            <Sparkles className="h-4 w-4" />
            <span>Powered by AI</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#4A5568] mb-4">
            Picked Just For You
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI analyzes your preferences and sustainability goals to curate the perfect product selection.
          </p>
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <button
            onClick={() => setCurrentView('products')}
            className="group inline-flex items-center space-x-2 bg-[#00A3A3] hover:bg-[#007A7A] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <span>View All Products</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* AI Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-[#F0F4F8] to-white rounded-xl">
            <div className="text-2xl font-bold text-[#00A3A3] mb-2">95%</div>
            <div className="text-[#4A5568] font-medium mb-1">Match Accuracy</div>
            <div className="text-sm text-gray-600">AI-powered personalization</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-[#F0F4F8] to-white rounded-xl">
            <div className="text-2xl font-bold text-[#00A3A3] mb-2">2.3M+</div>
            <div className="text-[#4A5568] font-medium mb-1">Happy Customers</div>
            <div className="text-sm text-gray-600">Trust our recommendations</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-[#F0F4F8] to-white rounded-xl">
            <div className="text-2xl font-bold text-[#00A3A3] mb-2">45%</div>
            <div className="text-[#4A5568] font-medium mb-1">Less Carbon Impact</div>
            <div className="text-sm text-gray-600">Through smart choices</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedRecommendations;