import React, { useState, useEffect } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Product, SearchResult } from '../../types';
import { mockProducts } from '../../data/mockData';
import { aiService } from '../../services/aiService';
import ProductCard from '../common/ProductCard';

const ProductCatalog: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Fashion', 'Electronics', 'Home & Garden', 'Furniture', 'Sports & Fitness'];

  useEffect(() => {
    if (selectedCategory === 'All') {
      setProducts(mockProducts);
    } else {
      setProducts(mockProducts.filter(product => product.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults(null);
      setProducts(mockProducts);
      return;
    }

    setLoading(true);
    try {
      const results = await aiService.searchProducts(query);
      setSearchResults(results);
      setProducts(results.products);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-[#4A5568] mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explore our curated collection of sustainable and innovative products, powered by AI recommendations.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          {/* AI-Powered Search */}
          <form onSubmit={handleSearchSubmit} className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products using natural language... (e.g., 'eco-friendly yoga gear')"
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A3A3] focus:border-transparent text-[#4A5568] placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#00A3A3] hover:bg-[#007A7A] disabled:bg-gray-300 text-white px-6 py-2 rounded-lg transition-colors duration-200"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {/* Search Suggestions */}
          {searchResults?.suggestions && searchResults.suggestions.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Suggested searches:</p>
              <div className="flex flex-wrap gap-2">
                {searchResults.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setSearchQuery(suggestion);
                      handleSearch(suggestion);
                    }}
                    className="text-xs bg-[#F0F4F8] hover:bg-[#00A3A3] hover:text-white text-[#4A5568] px-3 py-1 rounded-full transition-colors duration-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-sm font-medium text-[#4A5568]">Category:</span>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-[#00A3A3] text-white shadow-md'
                        : 'bg-gray-100 text-[#4A5568] hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-[#4A5568]">View:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#00A3A3] shadow-sm'
                      : 'text-gray-500 hover:text-[#4A5568]'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors duration-200 ${
                    viewMode === 'list'
                      ? 'bg-white text-[#00A3A3] shadow-sm'
                      : 'text-gray-500 hover:text-[#4A5568]'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-[#4A5568]">
            Showing <span className="font-semibold">{products.length}</span> products
            {searchResults && (
              <span> for "<span className="font-semibold">{searchQuery}</span>"</span>
            )}
          </p>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-[#4A5568] mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or browse different categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchResults(null);
                setSelectedCategory('All');
              }}
              className="bg-[#00A3A3] hover:bg-[#007A7A] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Show All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCatalog;