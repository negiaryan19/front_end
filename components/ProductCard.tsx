"use client";

import { useRef, useEffect, useState } from "react";
import { Star, ArrowUpRight, Zap } from "lucide-react";
import { gsap } from "gsap";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  index: number;
  onClick: () => void;
  showScore?: boolean;
  compositeScore?: number;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

export default function ProductCard({ product, index, onClick, showScore, compositeScore }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: "power3.out",
        }
      );
    }
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;

    setMousePosition({ x, y });

    gsap.to(cardRef.current, {
      rotateY: x,
      rotateX: -y,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1.03,
        y: -10,
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1.1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const savings = product.originalPrice - product.currentPrice;
  const discountPercent = Math.round(
    ((product.originalPrice - product.currentPrice) / product.originalPrice) * 100
  );

  return (
    <div
      ref={cardRef}
      className="relative group perspective-1000 cursor-pointer"
      style={{ transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div
        className={`relative glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
          isHovered ? "border-neon-purple/50 glow-purple" : ""
        }`}
      >
        {/* Best Deal Badge */}
        {product.isBestDeal && (
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-green/20 border border-neon-green/50 glow-green">
            <Zap className="w-4 h-4 text-neon-green" />
            <span className="text-xs font-semibold text-neon-green">BEST DEAL</span>
          </div>
        )}

        {/* Discount Badge */}
        <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-neon-purple/20 border border-neon-purple/50">
          <span className="text-xs font-semibold text-neon-purple">
            {discountPercent}% OFF
          </span>
        </div>

        {/* AI Score Badge */}
        {showScore && compositeScore !== undefined && (
          <div className="absolute bottom-52 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-neon-purple/30 to-neon-cyan/30 border border-white/20">
            <span className="text-xs font-bold text-white">{compositeScore}</span>
            <span className="text-xs text-white/80">/ 100</span>
          </div>
        )}

        {/* Product Image */}
        <div className="relative h-48 sm:h-56 bg-gradient-to-b from-white/5 to-transparent p-6 overflow-hidden">
          <img
            ref={imageRef}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain transition-transform"
          />
        </div>

        {/* Product Info */}
        <div className="p-5 space-y-3">
          {/* Category */}
          <span className="inline-block px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-xs text-neon-cyan">
            {product.category}
          </span>

          {/* Product Name */}
          <h3 className="text-lg font-semibold text-foreground line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm text-foreground">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviews.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">
              {formatPrice(product.currentPrice)}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          </div>

          {/* Savings */}
          <p className="text-sm text-neon-green font-medium">
            Save {formatPrice(savings)}
          </p>

          {/* Compare Button */}
          <button className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-white/10 text-foreground font-medium flex items-center justify-center gap-2 hover:from-neon-purple/30 hover:to-neon-blue/30 transition-all group/btn">
            <span>Compare Prices</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
