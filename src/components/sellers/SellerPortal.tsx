import React, { useState } from 'react';
import { Plus, Package, BarChart3, TrendingUp, Users, DollarSign, Leaf, AlertCircle } from 'lucide-react';
import { mockProducts } from '../../data/mockData';

const SellerPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    {
      title: 'Total Revenue',
      value: '$24,563',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Products Sold',
      value: '1,847',
      change: '+8.2%',
      icon: Package,
      color: 'text-[#00A3A3]',
      bgColor: 'bg-[#00A3A3]/10'
    },
    {
      title: 'Active Customers',
      value: '892',
      change: '+15.3%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Sustainability Score',
      value: '87/100',
      change: '+5.1%',
      icon: Leaf,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  const insights = [
    {
      title: 'Trending Categories',
      description: 'Sustainable fashion is trending 25% higher this month',
      action: 'Optimize Inventory',
      priority: 'high'
    },
    {
      title: 'Price Optimization',
      description: 'Consider adjusting prices for electronics category',
      action: 'Review Pricing',
      priority: 'medium'
    },
    {
      title: 'Inventory Alert',
      description: 'Low stock on 3 popular items',
      action: 'Restock Items',
      priority: 'high'
    }
  ];

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'insights', label: 'AI Insights', icon: AlertCircle }
  ];

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-[#4A5568] mb-2">
            Seller Portal
          </h1>
          <p className="text-lg text-gray-600">
            Manage your products, track performance, and grow your sustainable business
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-100">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-[#00A3A3] text-[#00A3A3]'
                      : 'border-transparent text-gray-500 hover:text-[#4A5568]'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-[#4A5568] mt-1">{stat.value}</p>
                      <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-[#4A5568] mb-4">Revenue Trend</h3>
                <div className="h-64 bg-gradient-to-br from-[#F0F4F8] to-white rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Revenue chart visualization would appear here</p>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-[#4A5568] mb-4">Top Categories</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#4A5568]">Sustainable Fashion</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-20 h-2 bg-[#00A3A3] rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium text-[#4A5568]">85%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#4A5568]">Electronics</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-16 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium text-[#4A5568]">68%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#4A5568]">Home & Garden</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-12 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium text-[#4A5568]">52%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Add Product Button */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-[#4A5568]">Product Management</h2>
              <button className="bg-[#00A3A3] hover:bg-[#007A7A] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Product List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F0F4F8] border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Product</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Category</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Price</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Stock</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Rating</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Sustainability</th>
                      <th className="text-left py-3 px-6 font-medium text-[#4A5568]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProducts.slice(0, 5).map((product) => (
                      <tr key={product.id} className="border-b border-gray-100 hover:bg-[#F0F4F8] transition-colors duration-200">
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                            <div>
                              <p className="font-medium text-[#4A5568]">{product.name}</p>
                              <p className="text-sm text-gray-500">{product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-[#4A5568]">{product.category}</td>
                        <td className="py-4 px-6 font-medium text-[#00A3A3]">${product.price}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            product.inStock 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-1">
                            <span className="text-yellow-400">★</span>
                            <span className="text-[#4A5568] font-medium">{product.rating}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-1">
                            <Leaf className="h-4 w-4 text-green-500" />
                            <span className="text-green-700 text-sm font-medium">
                              {product.sustainability.ethicalSourced ? 'High' : 'Medium'}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <button className="text-[#00A3A3] hover:text-[#007A7A] font-medium text-sm transition-colors duration-200">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-[#4A5568]">AI-Powered Market Insights</h2>
            
            {/* Insights Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {insights.map((insight, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#4A5568] mb-2">{insight.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{insight.description}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      insight.priority === 'high' 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {insight.priority === 'high' ? 'High Priority' : 'Medium Priority'}
                    </div>
                  </div>
                  <button className="bg-[#00A3A3] hover:bg-[#007A7A] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                    {insight.action}
                  </button>
                </div>
              ))}
            </div>

            {/* AI Recommendations */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-[#4A5568] mb-4">Personalized Recommendations</h3>
              <div className="space-y-4">
                <div className="p-4 bg-[#F0F4F8] rounded-lg">
                  <h4 className="font-medium text-[#4A5568] mb-2">Optimal Pricing Strategy</h4>
                  <p className="text-sm text-gray-600">
                    Based on market analysis, consider increasing prices for sustainable fashion items by 8-12% 
                    to align with premium positioning while maintaining demand.
                  </p>
                </div>
                <div className="p-4 bg-[#F0F4F8] rounded-lg">
                  <h4 className="font-medium text-[#4A5568] mb-2">Inventory Optimization</h4>
                  <p className="text-sm text-gray-600">
                    Stock up on eco-friendly electronics for the upcoming season. Demand is projected to increase 
                    by 35% based on current trends and customer behavior patterns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-[#4A5568]">Analytics Dashboard</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-[#4A5568] mb-4">Customer Demographics</h3>
                <div className="h-64 bg-gradient-to-br from-[#F0F4F8] to-white rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Customer demographics chart would appear here</p>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-[#4A5568] mb-4">Conversion Funnel</h3>
                <div className="h-64 bg-gradient-to-br from-[#F0F4F8] to-white rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Conversion funnel chart would appear here</p>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                <h4 className="text-2xl font-bold text-[#00A3A3] mb-2">3.2%</h4>
                <p className="text-[#4A5568] font-medium">Conversion Rate</p>
                <p className="text-sm text-gray-500">+0.5% from last month</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                <h4 className="text-2xl font-bold text-[#00A3A3] mb-2">$47.50</h4>
                <p className="text-[#4A5568] font-medium">Avg Order Value</p>
                <p className="text-sm text-gray-500">+$3.20 from last month</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                <h4 className="text-2xl font-bold text-[#00A3A3] mb-2">4.1</h4>
                <p className="text-[#4A5568] font-medium">Customer Lifetime Value</p>
                <p className="text-sm text-gray-500">+0.8 from last month</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerPortal;