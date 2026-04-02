import { NextResponse } from "next/server";
import {
  SearchProduct,
  SearchSeller,
  AIInsight,
  SELLER_TRUST_SCORES,
  calculateCompositeScore,
  PriceHistory,
} from "@/lib/types";

// Mock product database for demo (simulates SerpAPI + aggregated results)
const MOCK_PRODUCTS_DB: Record<string, Partial<SearchProduct>[]> = {
  iphone: [
    {
      name: "iPhone 15 Pro Max 256GB",
      description: "A17 Pro chip, Titanium design, 48MP camera system",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
      category: "Phones",
      rating: 4.8,
      reviews: 12543,
    },
    {
      name: "iPhone 15 Plus 128GB",
      description: "A16 Bionic chip, Dynamic Island, All-day battery",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      category: "Phones",
      rating: 4.7,
      reviews: 8765,
    },
    {
      name: "iPhone 14 128GB",
      description: "A15 Bionic chip, Crash Detection, Emergency SOS via satellite",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&h=400&fit=crop",
      category: "Phones",
      rating: 4.6,
      reviews: 15432,
    },
  ],
  samsung: [
    {
      name: "Samsung Galaxy S24 Ultra 512GB",
      description: "Galaxy AI, Snapdragon 8 Gen 3, 200MP camera, S Pen",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
      category: "Phones",
      rating: 4.7,
      reviews: 9876,
    },
    {
      name: "Samsung Galaxy Z Fold5",
      description: "Foldable display, Flex Mode, Galaxy AI features",
      image: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=400&h=400&fit=crop",
      category: "Phones",
      rating: 4.5,
      reviews: 5432,
    },
  ],
  laptop: [
    {
      name: "MacBook Air M3 15-inch",
      description: "M3 chip, 15.3-inch Liquid Retina, 18hr battery",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
      category: "Laptops",
      rating: 4.9,
      reviews: 7654,
    },
    {
      name: "ASUS ROG Zephyrus G14",
      description: "AMD Ryzen 9, RTX 4090, 165Hz display, AniMe Matrix",
      image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=400&fit=crop",
      category: "Laptops",
      rating: 4.6,
      reviews: 3456,
    },
    {
      name: "Dell XPS 15 OLED",
      description: "Intel Core i9, NVIDIA RTX 4070, 3.5K OLED display",
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
      category: "Laptops",
      rating: 4.7,
      reviews: 4321,
    },
  ],
  headphones: [
    {
      name: "Sony WH-1000XM5",
      description: "Industry-leading ANC, 30hr battery, LDAC Hi-Res Audio",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
      category: "Headphones",
      rating: 4.7,
      reviews: 8921,
    },
    {
      name: "Apple AirPods Pro 2",
      description: "H2 chip, Adaptive Transparency, USB-C, Find My",
      image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=400&h=400&fit=crop",
      category: "Headphones",
      rating: 4.8,
      reviews: 23456,
    },
    {
      name: "Bose QuietComfort Ultra",
      description: "Immersive Audio, CustomTune, Aware Mode",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      category: "Headphones",
      rating: 4.6,
      reviews: 6543,
    },
  ],
  shoes: [
    {
      name: "Nike Air Max 270 React",
      description: "React foam midsole, Max Air 270 unit, breathable mesh",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      category: "Shoes",
      rating: 4.5,
      reviews: 5432,
    },
    {
      name: "Adidas Ultraboost 23",
      description: "BOOST midsole, Primeknit upper, Continental rubber",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
      category: "Shoes",
      rating: 4.6,
      reviews: 7654,
    },
  ],
  skincare: [
    {
      name: "The Ordinary Niacinamide 10%",
      description: "Vitamin B3 serum, minimizes pores, oil control",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.6,
      reviews: 15678,
    },
    {
      name: "Cetaphil Gentle Cleanser 500ml",
      description: "Soap-free, sensitive skin, non-irritating formula",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
      category: "Skincare",
      rating: 4.5,
      reviews: 11234,
    },
  ],
  watch: [
    {
      name: "Apple Watch Ultra 2",
      description: "Titanium case, Action button, 36hr battery, Precision GPS",
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
      category: "Watches",
      rating: 4.8,
      reviews: 8765,
    },
    {
      name: "Samsung Galaxy Watch 6 Classic",
      description: "Rotating bezel, BioActive Sensor, Wear OS",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      category: "Watches",
      rating: 4.5,
      reviews: 4321,
    },
  ],
  tv: [
    {
      name: "Samsung QN90C 65-inch Neo QLED",
      description: "Neural Quantum Processor, Dolby Atmos, Object Tracking Sound",
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
      category: "TVs",
      rating: 4.7,
      reviews: 5432,
    },
    {
      name: "LG C3 65-inch OLED evo",
      description: "α9 AI Processor, Dolby Vision IQ, webOS 23",
      image: "https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=400&h=400&fit=crop",
      category: "TVs",
      rating: 4.8,
      reviews: 7654,
    },
  ],
};

// Indian e-commerce sellers with realistic pricing variations
const SELLERS = [
  { name: "Amazon", logo: "/logos/amazon.svg" },
  { name: "Flipkart", logo: "/logos/flipkart.svg" },
  { name: "Croma", logo: "/logos/croma.svg" },
  { name: "Reliance Digital", logo: "/logos/reliance.svg" },
  { name: "Tata Cliq", logo: "/logos/tatacliq.svg" },
  { name: "Myntra", logo: "/logos/myntra.svg" },
  { name: "Nykaa", logo: "/logos/nykaa.svg" },
];

function generatePrice(basePrice: number, variation: number): number {
  const min = basePrice * (1 - variation);
  const max = basePrice * (1 + variation);
  return Math.round((Math.random() * (max - min) + min) / 100) * 100;
}

function generatePriceHistory(): PriceHistory[] {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  let currentPrice = Math.round((Math.random() * 50000 + 10000) / 100) * 100;
  return months.map((date) => {
    const change = (Math.random() - 0.6) * 0.08; // Slightly downward trend
    currentPrice = Math.round(currentPrice * (1 + change) / 100) * 100;
    return { date, price: currentPrice };
  });
}

function generateSellers(category: string, basePrice: number): SearchSeller[] {
  // Filter sellers based on category
  let availableSellers = [...SELLERS];
  if (category === "Skincare") {
    availableSellers = availableSellers.filter(s => 
      ["Amazon", "Flipkart", "Nykaa", "Tata Cliq"].includes(s.name)
    );
  } else if (category === "Shoes") {
    availableSellers = availableSellers.filter(s => 
      ["Amazon", "Flipkart", "Myntra", "Tata Cliq"].includes(s.name)
    );
  } else {
    availableSellers = availableSellers.filter(s => 
      !["Nykaa", "Myntra"].includes(s.name)
    );
  }

  const sellers: SearchSeller[] = availableSellers
    .slice(0, 3 + Math.floor(Math.random() * 2))
    .map((seller) => {
      const price = generatePrice(basePrice, 0.08);
      const originalPrice = Math.round(price * (1.1 + Math.random() * 0.15) / 100) * 100;
      return {
        name: seller.name,
        logo: seller.logo,
        price,
        originalPrice,
        deliveryDays: Math.floor(Math.random() * 4) + 1,
        rating: 4 + Math.random() * 0.9,
        trustScore: SELLER_TRUST_SCORES[seller.name] || SELLER_TRUST_SCORES.Default,
      };
    });

  // Sort by price and mark lowest
  sellers.sort((a, b) => a.price - b.price);
  if (sellers.length > 0) {
    sellers[0].isLowestPrice = true;
  }

  return sellers;
}

function generateAIInsight(products: SearchProduct[], query: string): AIInsight {
  const bestDeal = products.find(p => p.isBestDeal) || products[0];
  const lowestSeller = bestDeal?.sellers.find(s => s.isLowestPrice);
  const fastestSeller = bestDeal?.sellers.reduce((a, b) => 
    a.deliveryDays < b.deliveryDays ? a : b
  );

  const priceTrends = [
    "Prices have dropped 12% over the last 30 days",
    "Current prices are at a 3-month low",
    "Expect further drops during upcoming sale season",
    "Price stable - good time to buy",
  ];

  const tips = [
    `Try adding to cart and waiting 24hrs - ${lowestSeller?.name} often sends a discount code`,
    "Check for bank offers - HDFC cards get extra 10% off",
    "Compare with open-box deals for additional 15% savings",
    "Subscribe to price alerts - this item frequently goes on flash sale",
  ];

  return {
    verdict: bestDeal 
      ? `Buy from ${lowestSeller?.name} - Best combination of price, trust, and delivery` 
      : "No clear winner - compare based on your priorities",
    priceTrend: priceTrends[Math.floor(Math.random() * priceTrends.length)],
    fastestDelivery: fastestSeller 
      ? `${fastestSeller.name} delivers in ${fastestSeller.deliveryDays} day${fastestSeller.deliveryDays > 1 ? 's' : ''}` 
      : "Standard delivery 2-3 days",
    negotiationTip: tips[Math.floor(Math.random() * tips.length)],
    summary: `Found ${products.length} products for "${query}". ${bestDeal?.name} from ${lowestSeller?.name} offers the best value with a composite score of ${bestDeal?.compositeScore}/100.`,
  };
}

export async function POST(request: Request) {
  const startTime = Date.now();
  
  try {
    const { query } = await request.json();
    
    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Invalid query" },
        { status: 400 }
      );
    }

    const normalizedQuery = query.toLowerCase().trim();
    
    // Find matching products from mock database
    let matchedProducts: Partial<SearchProduct>[] = [];
    
    for (const [keyword, products] of Object.entries(MOCK_PRODUCTS_DB)) {
      if (normalizedQuery.includes(keyword) || keyword.includes(normalizedQuery)) {
        matchedProducts = [...matchedProducts, ...products];
      }
    }

    // If no exact match, return some default products
    if (matchedProducts.length === 0) {
      // Search across all products for partial matches
      for (const products of Object.values(MOCK_PRODUCTS_DB)) {
        for (const product of products) {
          if (product.name?.toLowerCase().includes(normalizedQuery) ||
              product.description?.toLowerCase().includes(normalizedQuery)) {
            matchedProducts.push(product);
          }
        }
      }
    }

    // Still no results? Return trending products
    if (matchedProducts.length === 0) {
      matchedProducts = [
        ...MOCK_PRODUCTS_DB.iphone.slice(0, 2),
        ...MOCK_PRODUCTS_DB.headphones.slice(0, 2),
      ];
    }

    // Generate full product data with sellers and scores
    const products: SearchProduct[] = matchedProducts.map((product, index) => {
      const category = product.category || "Electronics";
      const basePrice = category === "Skincare" 
        ? 500 + Math.random() * 2000
        : category === "Shoes"
        ? 5000 + Math.random() * 15000
        : 20000 + Math.random() * 150000;

      const sellers = generateSellers(category, basePrice);
      const lowestPrice = sellers[0]?.price || basePrice;
      const highestPrice = sellers[sellers.length - 1]?.price || basePrice;
      
      // Calculate composite score based on best seller
      const bestSeller = sellers[0];
      const pricePosition = (lowestPrice - (lowestPrice * 0.9)) / (highestPrice - (lowestPrice * 0.9));
      const compositeScore = calculateCompositeScore(
        pricePosition,
        bestSeller?.trustScore || 70,
        product.rating || 4.5,
        bestSeller?.deliveryDays || 2
      );

      return {
        id: `search-${Date.now()}-${index}`,
        name: product.name || "Unknown Product",
        description: product.description || "",
        image: product.image || "",
        category,
        currentPrice: lowestPrice,
        originalPrice: sellers[0]?.originalPrice || Math.round(lowestPrice * 1.15),
        rating: product.rating || 4.5,
        reviews: product.reviews || Math.floor(Math.random() * 10000),
        isBestDeal: index === 0,
        compositeScore,
        sellers,
        priceHistory: generatePriceHistory(),
      };
    });

    // Sort by composite score
    products.sort((a, b) => b.compositeScore - a.compositeScore);
    if (products.length > 0) {
      products[0].isBestDeal = true;
    }

    // Generate AI insight
    const aiInsight = generateAIInsight(products, query);

    const searchTime = Date.now() - startTime;

    return NextResponse.json({
      products,
      aiInsight,
      query,
      totalResults: products.length,
      searchTime,
      cached: false,
    });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
