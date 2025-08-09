import React from 'react';
import { Leaf, Recycle, Heart, Globe, TreePine, Droplet, Sun, Wind } from 'lucide-react';

const SustainabilityHub: React.FC = () => {
  const initiatives = [
    {
      icon: TreePine,
      title: 'Carbon Neutral Shipping',
      description: 'All our shipments are carbon-neutral through renewable energy and offset programs.',
      impact: '50,000 kg CO2 offset',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Recycle,
      title: 'Circular Economy',
      description: 'Products designed for reuse, repair, and recycling to minimize waste.',
      impact: '85% recyclable products',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Heart,
      title: 'Ethical Sourcing',
      description: 'Fair trade partnerships ensuring ethical labor practices worldwide.',
      impact: '100% verified suppliers',
      color: 'text-red-500',
      bgColor: 'bg-red-100'
    },
    {
      icon: Sun,
      title: 'Renewable Energy',
      description: 'Our facilities run on 100% renewable energy sources.',
      impact: '2MW clean energy',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  const impactStats = [
    { value: '2.5M', label: 'kg CO2 Saved', icon: Globe },
    { value: '150K', label: 'Trees Protected', icon: TreePine },
    { value: '1.8M', label: 'Liters Water Saved', icon: Droplet },
    { value: '95%', label: 'Renewable Energy', icon: Wind }
  ];

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 text-green-600 font-medium text-sm mb-4">
            <Leaf className="h-4 w-4" />
            <span>Sustainability at the Core</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#4A5568] mb-6">
            Building a
            <span className="block text-green-600">Sustainable Future</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            At Nexus Commerce, sustainability isn't just a buzzword—it's the foundation of everything we do. 
            From ethical sourcing to carbon-neutral shipping, we're committed to creating positive environmental impact.
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactStats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-[#00A3A3] mb-1">{stat.value}</div>
              <div className="text-[#4A5568] font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Sustainability Initiatives */}
        <div className="mb-16">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#4A5568] text-center mb-12">
            Our Sustainability Initiatives
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {initiatives.map((initiative) => (
              <div key={initiative.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${initiative.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <initiative.icon className={`h-6 w-6 ${initiative.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#4A5568] mb-2">{initiative.title}</h3>
                    <p className="text-gray-600 mb-4">{initiative.description}</p>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-green-700">{initiative.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carbon Footprint Tracker */}
        <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-sm border border-gray-100 p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#4A5568] mb-4">
              Track Your Environmental Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every purchase on Nexus Commerce comes with detailed environmental impact information, 
              helping you make informed sustainable choices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-[#4A5568] mb-2">Carbon Footprint</h3>
              <p className="text-sm text-gray-600">
                See the CO2 impact of each product and shipping method
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplet className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-[#4A5568] mb-2">Water Usage</h3>
              <p className="text-sm text-gray-600">
                Understand the water consumption in product manufacturing
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Recycle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-[#4A5568] mb-2">Recyclability</h3>
              <p className="text-sm text-gray-600">
                Learn about product lifecycle and recycling options
              </p>
            </div>
          </div>
        </div>

        {/* Certification Partners */}
        <div className="text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#4A5568] mb-8">
            Certified by Leading Organizations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['B-Corp', 'Fair Trade', 'LEED Gold', 'Carbon Trust'].map((cert) => (
              <div key={cert} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-center">
                <span className="text-lg font-semibold text-[#4A5568]">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-br from-[#00A3A3] to-[#007A7A] rounded-2xl p-12 text-white">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Join the Sustainable Shopping Movement
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Make a positive impact with every purchase. Choose products that are good for you and the planet.
          </p>
          <button className="bg-white text-[#00A3A3] hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
            Start Shopping Sustainably
          </button>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityHub;