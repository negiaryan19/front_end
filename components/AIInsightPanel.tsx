"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { 
  Sparkles, 
  TrendingDown, 
  Truck, 
  Lightbulb, 
  ChevronDown,
  ChevronUp,
  Zap,
  Bot
} from "lucide-react";
import { AIInsight } from "@/lib/types";

interface AIInsightPanelProps {
  insight: AIInsight;
  query: string;
  searchTime: number;
  cached: boolean;
}

export default function AIInsightPanel({ insight, query, searchTime, cached }: AIInsightPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect for AI summary
  useEffect(() => {
    if (!insight.summary) return;
    
    let charIndex = 0;
    const fullText = insight.summary;
    
    const typeChar = () => {
      if (charIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, charIndex));
        charIndex++;
        setTimeout(typeChar, 15);
      } else {
        setIsTyping(false);
      }
    };
    
    typeChar();
  }, [insight.summary]);

  useEffect(() => {
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div
      ref={panelRef}
      className="mb-8 glass-card rounded-2xl overflow-hidden border border-neon-purple/30"
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center pulse-glow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              AI Analysis
              <span className="px-2 py-0.5 rounded-full bg-neon-purple/20 text-xs text-neon-purple">
                Powered by Claude
              </span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Intelligent price comparison for &quot;{query}&quot;
            </p>
          </div>
        </div>
        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4">
          {/* AI Summary with typewriter effect */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-neon-purple/10 to-neon-cyan/10 border border-neon-purple/20">
            <p className="text-foreground/90 leading-relaxed">
              {displayedText}
              {isTyping && (
                <span className="inline-block w-2 h-4 ml-1 bg-neon-purple animate-pulse" />
              )}
            </p>
          </div>

          {/* Insight Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Verdict */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-green/30 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-neon-green/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-neon-green" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Verdict</span>
              </div>
              <p className="text-sm text-foreground">{insight.verdict}</p>
            </div>

            {/* Price Trend */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-neon-cyan" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Price Trend</span>
              </div>
              <p className="text-sm text-foreground">{insight.priceTrend}</p>
            </div>

            {/* Fastest Delivery */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-blue/30 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-neon-blue/20 flex items-center justify-center">
                  <Truck className="w-4 h-4 text-neon-blue" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Fastest Delivery</span>
              </div>
              <p className="text-sm text-foreground">{insight.fastestDelivery}</p>
            </div>

            {/* Negotiation Tip */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-purple/30 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-neon-purple" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Pro Tip</span>
              </div>
              <p className="text-sm text-foreground">{insight.negotiationTip}</p>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Analyzed 50+ stores
              </span>
              <span>Response time: {searchTime}ms</span>
              {cached && (
                <span className="text-neon-green flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  Cached result
                </span>
              )}
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-neon-purple to-neon-blue text-white text-xs font-medium hover:opacity-90 transition-opacity">
              Deploy AI Negotiator
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
