import { Product, SearchResult, ChatMessage } from '../types';
import { mockProducts } from '../data/mockData';

class AIService {
  async searchProducts(query: string): Promise<SearchResult> {
    // Simulate AI-powered search
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const lowerQuery = query.toLowerCase();
    const filtered = mockProducts.filter(product => 
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );

    const suggestions = [
      'sustainable clothing',
      'eco-friendly electronics',
      'bamboo products',
      'solar powered devices',
      'recycled materials'
    ].filter(suggestion => 
      suggestion.toLowerCase().includes(lowerQuery) && suggestion !== query
    );

    return {
      products: filtered,
      suggestions,
      totalResults: filtered.length
    };
  }

  async getPersonalizedRecommendations(userPreferences: string[]): Promise<Product[]> {
    // Simulate AI personalization
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return mockProducts
      .filter(product => 
        userPreferences.some(pref => 
          product.category.toLowerCase().includes(pref) ||
          product.description.toLowerCase().includes(pref) ||
          product.name.toLowerCase().includes(pref)
        )
      )
      .slice(0, 4);
  }

  async generateProductDescription(product: Product): Promise<string> {
    // Simulate AI content generation
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const templates = [
      `Discover the ${product.name} - a perfect blend of innovation and sustainability. ${product.description} With a ${product.rating}/5 star rating from ${product.reviews} satisfied customers, this premium product delivers exceptional value while supporting environmental responsibility.`,
      `Experience premium quality with the ${product.name}. ${product.description} Join ${product.reviews} happy customers who've rated this product ${product.rating}/5 stars for its outstanding performance and eco-conscious design.`,
      `The ${product.name} represents the future of sustainable shopping. ${product.description} Trusted by ${product.reviews} customers with an impressive ${product.rating}/5 star rating.`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
  }

  async processChatMessage(message: string): Promise<ChatMessage> {
    // Simulate AI chatbot response
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const responses = {
      greeting: [
        "Hello! I'm your AI shopping assistant. How can I help you find the perfect sustainable products today?",
        "Hi there! I'm here to help you discover amazing eco-friendly products. What are you looking for?",
        "Welcome to Nexus Commerce! I can help you find products, track orders, or answer questions about sustainability."
      ],
      product: [
        "I'd be happy to help you find products! Could you tell me more about what you're looking for?",
        "Great choice! Our AI can recommend products based on your preferences. What category interests you most?",
        "I can show you our most popular sustainable products or search for something specific. What would you prefer?"
      ],
      order: [
        "I can help you track your orders! Please provide your order number and I'll get the latest status.",
        "For order tracking, I'll need your order number. You can find it in your confirmation email.",
        "Let me help you with order information. What's your order number?"
      ],
      sustainability: [
        "Sustainability is at the heart of everything we do! All our products include carbon footprint information and ethical sourcing details.",
        "I'm glad you're interested in sustainable shopping! We partner with eco-conscious sellers and provide detailed environmental impact information.",
        "Our platform helps you make environmentally responsible choices. Each product shows its sustainability rating and carbon footprint."
      ],
      default: [
        "I'm here to help! You can ask me about products, orders, sustainability, or anything else related to your shopping experience.",
        "That's an interesting question! I can help you with product recommendations, order tracking, or information about our sustainability initiatives.",
        "I'd be happy to assist you! Feel free to ask about products, shipping, returns, or our eco-friendly practices."
      ]
    };

    let responseType = 'default';
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      responseType = 'greeting';
    } else if (lowerMessage.includes('product') || lowerMessage.includes('buy') || lowerMessage.includes('search')) {
      responseType = 'product';
    } else if (lowerMessage.includes('order') || lowerMessage.includes('track') || lowerMessage.includes('shipping')) {
      responseType = 'order';
    } else if (lowerMessage.includes('sustain') || lowerMessage.includes('eco') || lowerMessage.includes('environment')) {
      responseType = 'sustainability';
    }

    const responseArray = responses[responseType as keyof typeof responses];
    const randomResponse = responseArray[Math.floor(Math.random() * responseArray.length)];

    return {
      id: Date.now().toString(),
      message: randomResponse,
      sender: 'ai',
      timestamp: new Date()
    };
  }
}

export const aiService = new AIService();