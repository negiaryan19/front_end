"use client";

import { useRef, useEffect, useState } from "react";
import { X, Star, Truck, Shield, Bot, ChevronDown, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { Product } from "@/lib/data";
import PriceChart from "./PriceChart";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sellerCardsRef = useRef<HTMLDivElement>(null);
  const [typewriterText, setTypewriterText] = useState("");

  const aiInsight = `Lowest price in the last 30 days! This is the best time to buy. Price dropped ${Math.round(
    ((product.originalPrice - product.currentPrice) / product.originalPrice) * 100
  )}% since January.`;

  useEffect(() => {
    // Prevent body scroll
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      // Modal backdrop fade
      gsap.fromTo(
        modalRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );

      // Content slide up
      gsap.fromTo(
        contentRef.current,
        { y: 100, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }
      );

      // Stagger seller cards
      if (sellerCardsRef.current) {
        const cards = sellerCardsRef.current.children;
        gsap.fromTo(
          cards,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            delay: 0.3,
            ease: "power3.out",
          }
        );
      }
    }, modalRef);

    return () => {
      document.body.style.overflow = "unset";
      ctx.revert();
    };
  }, []);

  // Typewriter effect for AI insight
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= aiInsight.length) {
        setTypewriterText(aiInsight.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [aiInsight]);

  const handleClose = () => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: 100,
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: "power3.in",
      });
      gsap.to(modalRef.current, {
        opacity: 0,
        duration: 0.3,
        delay: 0.1,
        onComplete: onClose,
      });
    });
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass rounded-3xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Product Image */}
            <div className="relative aspect-square rounded-2xl bg-gradient-to-b from-white/5 to-transparent p-8 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-sm text-neon-cyan">
                {product.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {product.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-white/20"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-foreground font-medium">
                  {product.rating}
                </span>
                <span className="text-muted-foreground">
                  ({product.reviews.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            {/* Price History Chart */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Price History
              </h3>
              <PriceChart data={product.priceHistory} />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* AI Insights */}
            <div className="glass-card rounded-2xl p-6 border border-neon-purple/30 glow-purple">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  AI Insights
                </h3>
              </div>
              <p className="text-foreground/90 leading-relaxed">
                {typewriterText}
                <span className="inline-block w-0.5 h-5 bg-neon-purple ml-1 animate-pulse" />
              </p>
            </div>

            {/* Sellers List */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">
                Compare Sellers
              </h3>
              <div ref={sellerCardsRef} className="space-y-3">
                {product.sellers.map((seller, index) => (
                  <div
                    key={seller.name}
                    className={`relative glass-card rounded-2xl p-5 transition-all hover:bg-white/10 ${
                      seller.isLowestPrice
                        ? "border-neon-green/50 glow-green"
                        : ""
                    }`}
                  >
                    {seller.isLowestPrice && (
                      <div className="absolute -top-3 left-4 px-3 py-1 rounded-full bg-neon-green text-black text-xs font-bold">
                        LOWEST PRICE
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center p-2">
                          <span className="text-sm font-bold text-foreground">
                            {seller.name.slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {seller.name}
                          </h4>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              {seller.rating}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Truck className="w-3.5 h-3.5" />
                              {seller.deliveryDays} days
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xl font-bold text-foreground">
                          {formatPrice(seller.price)}
                        </p>
                        <p className="text-sm text-muted-foreground line-through">
                          {formatPrice(seller.originalPrice)}
                        </p>
                      </div>
                    </div>

                    <button className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-white/10 text-foreground font-medium hover:from-neon-purple/30 hover:to-neon-blue/30 transition-all">
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Negotiator Button */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-semibold flex items-center justify-center gap-3 hover:opacity-90 transition-opacity pulse-glow">
              <Bot className="w-6 h-6" />
              Deploy AI Negotiator
            </button>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-neon-green" />
                Secure Checkout
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-neon-cyan" />
                Fast Delivery
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
