export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  sustainability: {
    carbonFootprint: string;
    ethicalSourced: boolean;
    recyclable: boolean;
  };
  rating: number;
  reviews: number;
  inStock: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  preferences: string[];
  purchaseHistory: Product[];
  sustainabilityScore: number;
}

export interface Seller {
  id: string;
  name: string;
  email: string;
  businessName: string;
  products: Product[];
  sustainabilityRating: number;
  totalSales: number;
}

export interface ChatMessage {
  id: string;
  message: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface SearchResult {
  products: Product[];
  suggestions: string[];
  totalResults: number;
}