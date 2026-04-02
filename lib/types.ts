// Product types for the search system
export interface SearchSeller {
  name: string;
  logo: string;
  price: number;
  originalPrice: number;
  deliveryDays: number;
  rating: number;
  trustScore: number;
  isLowestPrice?: boolean;
  link?: string;
}

export interface PriceHistory {
  date: string;
  price: number;
}

export interface SearchProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  currentPrice: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  isBestDeal?: boolean;
  compositeScore: number;
  sellers: SearchSeller[];
  priceHistory: PriceHistory[];
}

export interface AIInsight {
  verdict: string;
  priceTrend: string;
  fastestDelivery: string;
  negotiationTip: string;
  summary: string;
}

export interface SearchResult {
  products: SearchProduct[];
  aiInsight: AIInsight | null;
  query: string;
  totalResults: number;
  searchTime: number;
  cached: boolean;
}

// Seller trust scores (pre-defined for Indian e-commerce)
export const SELLER_TRUST_SCORES: Record<string, number> = {
  "Amazon": 95,
  "Flipkart": 92,
  "Myntra": 88,
  "Nykaa": 85,
  "Croma": 85,
  "Reliance Digital": 84,
  "Samsung": 90,
  "Apple": 98,
  "Nike": 92,
  "Adidas": 90,
  "Tata Cliq": 82,
  "Ajio": 80,
  "Meesho": 40,
  "Snapdeal": 55,
  "Default": 60,
};

// Calculate composite score for a product/seller combination
export function calculateCompositeScore(
  pricePosition: number, // 0-1, lower is better
  trustScore: number, // 0-100
  rating: number, // 0-5
  deliveryDays: number // lower is better
): number {
  // Weights for each factor
  const weights = {
    price: 0.35,
    trust: 0.25,
    rating: 0.25,
    delivery: 0.15,
  };

  // Normalize all scores to 0-100
  const priceScore = (1 - pricePosition) * 100;
  const normalizedRating = (rating / 5) * 100;
  const deliveryScore = Math.max(0, 100 - deliveryDays * 15); // Penalize longer delivery

  return Math.round(
    priceScore * weights.price +
    trustScore * weights.trust +
    normalizedRating * weights.rating +
    deliveryScore * weights.delivery
  );
}

// Format price in INR with Indian number system
export function formatINR(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

// Calculate discount percentage
export function calculateDiscount(current: number, original: number): number {
  return Math.round(((original - current) / original) * 100);
}
