export interface Seller {
  name: string;
  logo: string;
  price: number;
  originalPrice: number;
  deliveryDays: number;
  rating: number;
  isLowestPrice?: boolean;
}

export interface PriceHistory {
  date: string;
  price: number;
}

export interface Product {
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
  sellers: Seller[];
  priceHistory: PriceHistory[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max 256GB",
    description:
      "The most powerful iPhone ever. Features the A17 Pro chip, titanium design, and the most advanced camera system in an iPhone. Capture stunning 48MP photos and enjoy all-day battery life.",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    category: "Phones",
    currentPrice: 149900,
    originalPrice: 159900,
    rating: 4.8,
    reviews: 12543,
    isBestDeal: true,
    sellers: [
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 149900,
        originalPrice: 159900,
        deliveryDays: 2,
        rating: 4.5,
        isLowestPrice: true,
      },
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 152900,
        originalPrice: 159900,
        deliveryDays: 3,
        rating: 4.3,
      },
      {
        name: "Croma",
        logo: "https://media.croma.com/image/upload/v1662703569/Croma_Assets/CMS/Logos/croma-logo_iicdhq.svg",
        price: 154900,
        originalPrice: 159900,
        deliveryDays: 4,
        rating: 4.2,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 159900 },
      { date: "Feb", price: 157900 },
      { date: "Mar", price: 155900 },
      { date: "Apr", price: 154900 },
      { date: "May", price: 152900 },
      { date: "Jun", price: 149900 },
    ],
  },
  {
    id: "2",
    name: "Sony WH-1000XM5 Wireless Headphones",
    description:
      "Industry-leading noise cancellation with two processors controlling 8 microphones. Crystal clear hands-free calling and up to 30-hour battery life.",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    category: "Headphones",
    currentPrice: 26990,
    originalPrice: 34990,
    rating: 4.7,
    reviews: 8921,
    sellers: [
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 26990,
        originalPrice: 34990,
        deliveryDays: 2,
        rating: 4.4,
        isLowestPrice: true,
      },
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 27990,
        originalPrice: 34990,
        deliveryDays: 1,
        rating: 4.6,
      },
      {
        name: "Reliance Digital",
        logo: "https://www.reliancedigital.in/medias/Reliance-Digital-Logo.png",
        price: 29990,
        originalPrice: 34990,
        deliveryDays: 3,
        rating: 4.1,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 34990 },
      { date: "Feb", price: 32990 },
      { date: "Mar", price: 30990 },
      { date: "Apr", price: 29990 },
      { date: "May", price: 27990 },
      { date: "Jun", price: 26990 },
    ],
  },
  {
    id: "3",
    name: "Nike Air Max 270 React",
    description:
      "The Nike Air Max 270 React combines a full-length React foam midsole with a Max Air 270 unit for soft, responsive cushioning and a bold look.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Shoes",
    currentPrice: 12995,
    originalPrice: 15995,
    rating: 4.5,
    reviews: 5432,
    isBestDeal: true,
    sellers: [
      {
        name: "Nike",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
        price: 12995,
        originalPrice: 15995,
        deliveryDays: 4,
        rating: 4.8,
        isLowestPrice: true,
      },
      {
        name: "Myntra",
        logo: "https://images.bewakoof.com/original/myntra-logo-1610704477.png",
        price: 13495,
        originalPrice: 15995,
        deliveryDays: 3,
        rating: 4.4,
      },
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 13995,
        originalPrice: 15995,
        deliveryDays: 2,
        rating: 4.5,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 15995 },
      { date: "Feb", price: 15495 },
      { date: "Mar", price: 14995 },
      { date: "Apr", price: 13995 },
      { date: "May", price: 13495 },
      { date: "Jun", price: 12995 },
    ],
  },
  {
    id: "4",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    description:
      "A high-strength vitamin and mineral blemish formula. Features 10% niacinamide and 1% zinc to balance visible aspects of sebum and minimize pore appearance.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    category: "Skincare",
    currentPrice: 590,
    originalPrice: 790,
    rating: 4.6,
    reviews: 15678,
    sellers: [
      {
        name: "Nykaa",
        logo: "https://images.nykaa.com/uploads/8f24c304-fe05-4c20-be91-87e9f5f2aa74.png",
        price: 590,
        originalPrice: 790,
        deliveryDays: 3,
        rating: 4.5,
        isLowestPrice: true,
      },
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 650,
        originalPrice: 790,
        deliveryDays: 2,
        rating: 4.4,
      },
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 699,
        originalPrice: 790,
        deliveryDays: 4,
        rating: 4.2,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 790 },
      { date: "Feb", price: 750 },
      { date: "Mar", price: 690 },
      { date: "Apr", price: 650 },
      { date: "May", price: 620 },
      { date: "Jun", price: 590 },
    ],
  },
  {
    id: "5",
    name: 'Samsung Galaxy S24 Ultra 512GB',
    description:
      'Experience Galaxy AI. The most powerful Galaxy smartphone yet with the built-in S Pen, a titanium frame, and a 200MP camera.',
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    category: "Phones",
    currentPrice: 129999,
    originalPrice: 144999,
    rating: 4.7,
    reviews: 9876,
    sellers: [
      {
        name: "Samsung",
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
        price: 129999,
        originalPrice: 144999,
        deliveryDays: 2,
        rating: 4.7,
        isLowestPrice: true,
      },
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 132999,
        originalPrice: 144999,
        deliveryDays: 1,
        rating: 4.5,
      },
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 134999,
        originalPrice: 144999,
        deliveryDays: 2,
        rating: 4.4,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 144999 },
      { date: "Feb", price: 142999 },
      { date: "Mar", price: 139999 },
      { date: "Apr", price: 135999 },
      { date: "May", price: 132999 },
      { date: "Jun", price: 129999 },
    ],
  },
  {
    id: "6",
    name: "Apple AirPods Pro (2nd Gen)",
    description:
      "Rebuilt from the sound up. Featuring the all-new H2 chip for smarter noise cancellation, Adaptive Transparency, and personalized spatial audio.",
    image:
      "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=400&h=400&fit=crop",
    category: "Headphones",
    currentPrice: 20990,
    originalPrice: 26900,
    rating: 4.8,
    reviews: 23456,
    isBestDeal: true,
    sellers: [
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 20990,
        originalPrice: 26900,
        deliveryDays: 1,
        rating: 4.6,
        isLowestPrice: true,
      },
      {
        name: "Croma",
        logo: "https://media.croma.com/image/upload/v1662703569/Croma_Assets/CMS/Logos/croma-logo_iicdhq.svg",
        price: 21990,
        originalPrice: 26900,
        deliveryDays: 3,
        rating: 4.3,
      },
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 22490,
        originalPrice: 26900,
        deliveryDays: 2,
        rating: 4.4,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 26900 },
      { date: "Feb", price: 25900 },
      { date: "Mar", price: 24900 },
      { date: "Apr", price: 23490 },
      { date: "May", price: 21990 },
      { date: "Jun", price: 20990 },
    ],
  },
  {
    id: "7",
    name: "Adidas Ultraboost 22",
    description:
      "Experience incredible energy return with BOOST midsole. Primeknit upper fits like a sock. Continental Rubber outsole for superior grip.",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    category: "Shoes",
    currentPrice: 14999,
    originalPrice: 19999,
    rating: 4.6,
    reviews: 7654,
    sellers: [
      {
        name: "Adidas",
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
        price: 14999,
        originalPrice: 19999,
        deliveryDays: 3,
        rating: 4.7,
        isLowestPrice: true,
      },
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 15999,
        originalPrice: 19999,
        deliveryDays: 2,
        rating: 4.5,
      },
      {
        name: "Myntra",
        logo: "https://images.bewakoof.com/original/myntra-logo-1610704477.png",
        price: 16499,
        originalPrice: 19999,
        deliveryDays: 4,
        rating: 4.4,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 19999 },
      { date: "Feb", price: 18999 },
      { date: "Mar", price: 17999 },
      { date: "Apr", price: 16499 },
      { date: "May", price: 15499 },
      { date: "Jun", price: 14999 },
    ],
  },
  {
    id: "8",
    name: "Cetaphil Gentle Skin Cleanser 500ml",
    description:
      "Gentle, non-irritating cleanser designed for sensitive skin. Soap-free formula that won&apos;t strip skin of natural protective oils.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
    category: "Skincare",
    currentPrice: 799,
    originalPrice: 1099,
    rating: 4.5,
    reviews: 11234,
    sellers: [
      {
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        price: 799,
        originalPrice: 1099,
        deliveryDays: 1,
        rating: 4.5,
        isLowestPrice: true,
      },
      {
        name: "Nykaa",
        logo: "https://images.nykaa.com/uploads/8f24c304-fe05-4c20-be91-87e9f5f2aa74.png",
        price: 849,
        originalPrice: 1099,
        deliveryDays: 3,
        rating: 4.4,
      },
      {
        name: "Flipkart",
        logo: "https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png",
        price: 899,
        originalPrice: 1099,
        deliveryDays: 2,
        rating: 4.3,
      },
    ],
    priceHistory: [
      { date: "Jan", price: 1099 },
      { date: "Feb", price: 1049 },
      { date: "Mar", price: 999 },
      { date: "Apr", price: 899 },
      { date: "May", price: 849 },
      { date: "Jun", price: 799 },
    ],
  },
];
