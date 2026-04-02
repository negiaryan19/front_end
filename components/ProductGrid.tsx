"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import AIInsightPanel from "./AIInsightPanel";
import { useSearch } from "@/contexts/SearchContext";
import { products as defaultProducts, Product } from "@/lib/data";
import { SearchProduct } from "@/lib/types";
import { Filter, TrendingUp, Sparkles, Clock, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const categories = ["All", "Phones", "Laptops", "Headphones", "Shoes", "Skincare", "Watches", "TVs"];

export default function ProductGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const { results, aiInsight, isSearched, isLoading, query, searchTime, cached, selectedCategory, setSelectedCategory } = useSearch();
  const [selectedProduct, setSelectedProduct] = useState<Product | SearchProduct | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Convert SearchProduct to Product format for modal compatibility
  const convertToProduct = (searchProduct: SearchProduct): Product => ({
    id: searchProduct.id,
    name: searchProduct.name,
    description: searchProduct.description,
    image: searchProduct.image,
    category: searchProduct.category,
    currentPrice: searchProduct.currentPrice,
    originalPrice: searchProduct.originalPrice,
    rating: searchProduct.rating,
    reviews: searchProduct.reviews,
    isBestDeal: searchProduct.isBestDeal,
    sellers: searchProduct.sellers.map(s => ({
      name: s.name,
      logo: s.logo,
      price: s.price,
      originalPrice: s.originalPrice,
      deliveryDays: s.deliveryDays,
      rating: s.rating,
      isLowestPrice: s.isLowestPrice,
    })),
    priceHistory: searchProduct.priceHistory,
  });

  // Use search results if searched, otherwise default products
  const displayProducts = useMemo(() => {
    if (isSearched && results.length > 0) {
      return results;
    }
    return defaultProducts;
  }, [isSearched, results]);

  // Filter by category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return displayProducts;
    }
    return displayProducts.filter((p) => p.category === selectedCategory);
  }, [displayProducts, selectedCategory]);

  // Get available categories from current products
  const availableCategories = useMemo(() => {
    const cats = new Set(displayProducts.map(p => p.category));
    return ["All", ...Array.from(cats)];
  }, [displayProducts]);

  return (
    <>
      <section ref={sectionRef} id="results" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* AI Insight Panel - Only shown after search */}
          {isSearched && aiInsight && !isLoading && (
            <AIInsightPanel insight={aiInsight} query={query} searchTime={searchTime} cached={cached} />
          )}

          {/* Section Header */}
          <div ref={titleRef} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
                {isSearched ? (
                  <Sparkles className="w-5 h-5 text-white" />
                ) : (
                  <TrendingUp className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground">
                  {isSearched ? `Results for "${query}"` : "Trending Deals"}
                </h2>
                <p className="text-muted-foreground flex items-center gap-2">
                  {isSearched ? (
                    <>
                      <span>{filteredProducts.length} products found</span>
                      {searchTime > 0 && (
                        <>
                          <span className="text-muted-foreground/50">•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {searchTime}ms
                          </span>
                        </>
                      )}
                      {cached && (
                        <>
                          <span className="text-muted-foreground/50">•</span>
                          <span className="flex items-center gap-1 text-neon-green">
                            <Zap className="w-3 h-3" />
                            Cached
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    "Best prices found by our AI"
                  )}
                </p>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-5 h-5 text-muted-foreground" />
              {availableCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-neon-purple to-neon-blue text-white"
                      : "glass-card text-foreground/80 hover:text-foreground hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="glass-card rounded-2xl p-4 animate-pulse"
                >
                  <div className="aspect-square rounded-xl bg-white/5 mb-4" />
                  <div className="h-4 bg-white/5 rounded mb-2 w-3/4" />
                  <div className="h-3 bg-white/5 rounded mb-4 w-1/2" />
                  <div className="flex gap-2">
                    <div className="h-6 bg-white/5 rounded w-20" />
                    <div className="h-6 bg-white/5 rounded w-16" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Product Grid */}
          {!isLoading && filteredProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product as Product}
                  index={index}
                  onClick={() => setSelectedProduct(product)}
                  showScore={isSearched && 'compositeScore' in product}
                  compositeScore={'compositeScore' in product ? product.compositeScore : undefined}
                />
              ))}
            </div>
          )}

          {/* No Results */}
          {!isLoading && isSearched && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground">
                Try searching for something else or browse trending deals
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={'compositeScore' in selectedProduct ? convertToProduct(selectedProduct) : selectedProduct as Product}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
