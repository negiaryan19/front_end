"use client";

import { useRef, useEffect, useState, FormEvent } from "react";
import { Search, Mic, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import { gsap } from "gsap";
import { useSearch } from "@/contexts/SearchContext";

const placeholders = [
  "Search iPhone 15 Pro Max...",
  "Search Sony headphones...",
  "Search Nike Air Max...",
  "Search skincare products...",
  "Search gaming laptops...",
];

const popularSearches = [
  "iPhone 15",
  "Samsung TV",
  "MacBook Air",
  "Sony Headphones",
  "Nike Shoes",
  "Skincare",
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  const { query, setQuery, search, isLoading, isSearched } = useSearch();
  const [inputValue, setInputValue] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect for placeholder
  useEffect(() => {
    if (inputValue) return; // Don't animate if user is typing
    
    const currentPlaceholder = placeholders[placeholderIndex];
    let charIndex = 0;
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      const typeChar = () => {
        if (charIndex <= currentPlaceholder.length) {
          setDisplayedPlaceholder(currentPlaceholder.slice(0, charIndex));
          charIndex++;
          timeout = setTimeout(typeChar, 80);
        } else {
          setTimeout(() => setIsTyping(false), 2000);
        }
      };
      typeChar();
    } else {
      const deleteChar = () => {
        if (charIndex > 0) {
          setDisplayedPlaceholder(currentPlaceholder.slice(0, charIndex - 1));
          charIndex--;
          timeout = setTimeout(deleteChar, 40);
        } else {
          setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
          setIsTyping(true);
        }
      };
      charIndex = currentPlaceholder.length;
      deleteChar();
    }

    return () => clearTimeout(timeout);
  }, [placeholderIndex, isTyping, inputValue]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate blobs
      gsap.to(blob1Ref.current, {
        x: 100,
        y: -50,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(blob2Ref.current, {
        x: -80,
        y: 80,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(blob3Ref.current, {
        x: 60,
        y: 60,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Hero content animations
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          searchContainerRef.current,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (searchContainerRef.current) {
      gsap.to(searchContainerRef.current, {
        scale: isSearchFocused ? 1.02 : 1,
        boxShadow: isSearchFocused
          ? "0 0 40px rgba(168, 85, 247, 0.5), 0 0 80px rgba(168, 85, 247, 0.2)"
          : "0 0 20px rgba(168, 85, 247, 0.3)",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [isSearchFocused]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      await search(inputValue.trim());
      // Scroll to results
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const handlePopularSearch = async (term: string) => {
    setInputValue(term);
    await search(term);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section
      ref={heroRef}
      className={`relative flex items-center justify-center overflow-hidden pt-16 transition-all duration-500 ${
        isSearched ? "min-h-[60vh]" : "min-h-screen"
      }`}
    >
      {/* Animated gradient blobs */}
      <div
        ref={blob1Ref}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-neon-purple/20 blur-3xl"
      />
      <div
        ref={blob2Ref}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon-cyan/20 blur-3xl"
      />
      <div
        ref={blob3Ref}
        className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-neon-blue/15 blur-3xl"
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6"
        >
          <span className="gradient-text">Agentic Browser</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Your personal AI shopper — finding the best deals across the web
        </p>

        {/* Main Search Bar */}
        <form onSubmit={handleSubmit} ref={searchContainerRef} className="relative max-w-2xl mx-auto">
          <div className="relative glass-card rounded-2xl p-1.5 glow-purple">
            <div className="relative flex items-center">
              {isLoading ? (
                <Loader2 className="absolute left-5 w-6 h-6 text-neon-purple animate-spin" />
              ) : (
                <Search className="absolute left-5 w-6 h-6 text-neon-purple" />
              )}
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={inputValue ? "" : displayedPlaceholder}
                className="w-full pl-14 pr-32 py-5 rounded-xl bg-white/5 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none transition-all"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                disabled={isLoading}
              />
              <div className="absolute right-3 flex items-center gap-2">
                <button
                  type="button"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors pulse-glow"
                >
                  <Mic className="w-5 h-5 text-neon-purple" />
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-medium flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Searching
                    </>
                  ) : (
                    <>
                      Search
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* AI Badge */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 text-xs text-foreground/80">
              <Sparkles className="w-3 h-3 text-neon-purple" />
              AI-Powered Comparison
            </div>
          </div>
        </form>

        {/* Popular searches */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-muted-foreground">Popular:</span>
          {popularSearches.map((term) => (
            <button
              key={term}
              onClick={() => handlePopularSearch(term)}
              disabled={isLoading}
              className="px-4 py-2 rounded-full glass-card text-sm text-foreground/80 hover:text-foreground hover:bg-white/10 transition-all disabled:opacity-50"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="mt-8 flex items-center justify-center gap-3 text-muted-foreground">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-sm">AI is analyzing prices across 50+ stores...</span>
          </div>
        )}
      </div>
    </section>
  );
}
