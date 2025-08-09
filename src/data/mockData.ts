import { Product, User } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Sustainable Cotton T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Fashion',
    description: 'Premium organic cotton t-shirt made from sustainably sourced materials. Comfortable, durable, and environmentally conscious.',
    sustainability: {
      carbonFootprint: 'Low - 2.1kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.8,
    reviews: 234,
    inStock: true
  },
  {
    id: '2',
    name: 'Smart Fitness Tracker',
    price: 199.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Advanced fitness tracker with AI-powered health insights, heart rate monitoring, and sustainable packaging.',
    sustainability: {
      carbonFootprint: 'Medium - 8.5kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.6,
    reviews: 892,
    inStock: true
  },
  {
    id: '3',
    name: 'Bamboo Kitchen Set',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Home & Garden',
    description: 'Eco-friendly bamboo kitchen utensil set. Biodegradable, antibacterial, and perfect for sustainable cooking.',
    sustainability: {
      carbonFootprint: 'Very Low - 0.8kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.9,
    reviews: 456,
    inStock: true
  },
  {
    id: '4',
    name: 'Ergonomic Desk Chair',
    price: 349.99,
    image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Furniture',
    description: 'Premium ergonomic office chair with recycled materials and carbon-neutral shipping.',
    sustainability: {
      carbonFootprint: 'Medium - 15.2kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.7,
    reviews: 178,
    inStock: true
  },
  {
    id: '5',
    name: 'Solar Power Bank',
    price: 59.99,
    image: 'https://images.pexels.com/photos/4498484/pexels-photo-4498484.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Portable solar power bank with wireless charging capability. Perfect for eco-conscious tech enthusiasts.',
    sustainability: {
      carbonFootprint: 'Low - 3.2kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.5,
    reviews: 623,
    inStock: true
  },
  {
    id: '6',
    name: 'Recycled Yoga Mat',
    price: 79.99,
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Sports & Fitness',
    description: 'Premium yoga mat made from 100% recycled materials with superior grip and comfort.',
    sustainability: {
      carbonFootprint: 'Very Low - 1.5kg CO2',
      ethicalSourced: true,
      recyclable: true
    },
    rating: 4.8,
    reviews: 341,
    inStock: true
  }
];

export const mockUser: User = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  preferences: ['sustainable', 'technology', 'fitness'],
  purchaseHistory: [mockProducts[0], mockProducts[1]],
  sustainabilityScore: 85
};