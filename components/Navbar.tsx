"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { Search, Mic, Menu, X, Sparkles, Loader2 } from "lucide-react";
import { gsap } from "gsap";
import { useSearch } from "@/contexts/SearchContext";

export default function Navbar() {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const micRef = useRef<HTMLButtonElement>(null);

  const { search, isLoading, clearSearch } = useSearch();

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  useEffect(() => {
    if (searchRef.current) {
      gsap.to(searchRef.current, {
        scale: isSearchFocused ? 1.02 : 1,
        boxShadow: isSearchFocused
          ? "0 0 30px rgba(168, 85, 247, 0.5), 0 0 60px rgba(168, 85, 247, 0.2)"
          : "0 0 0px rgba(168, 85, 247, 0)",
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

  const handleHomeClick = () => {
    clearSearch();
    setInputValue("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <button
            onClick={handleHomeClick}
            className="flex items-center gap-2 flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-foreground hidden sm:block">
              Agentic AI
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={handleHomeClick}
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              Home
            </button>
            <a
              href="#results"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              Trending
            </a>
            <a
              href="#"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              Categories
            </a>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSubmit} ref={searchRef} className="flex-1 max-w-xl mx-4">
            <div className="relative">
              {isLoading ? (
                <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neon-purple animate-spin" />
              ) : (
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              )}
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-12 pr-12 py-2.5 rounded-full bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-purple/50 transition-all"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                disabled={isLoading}
              />
              <button
                ref={micRef}
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center hover:bg-neon-purple/30 transition-colors pulse-glow"
              >
                <Mic className="w-4 h-4 text-neon-purple" />
              </button>
            </div>
          </form>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                handleHomeClick();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 rounded-lg text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
            >
              Home
            </button>
            <a
              href="#results"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 rounded-lg text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
            >
              Trending
            </a>
            <a
              href="#"
              className="block px-4 py-2 rounded-lg text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
            >
              Categories
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
