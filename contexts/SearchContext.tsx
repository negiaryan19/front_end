"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { SearchProduct, AIInsight, SearchResult } from "@/lib/types";

interface SearchContextType {
  query: string;
  setQuery: (query: string) => void;
  results: SearchProduct[];
  aiInsight: AIInsight | null;
  isLoading: boolean;
  isSearched: boolean;
  searchTime: number;
  cached: boolean;
  search: (searchQuery: string) => Promise<void>;
  clearSearch: () => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchProduct[]>([]);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearched, setIsSearched] = useState(false);
  const [searchTime, setSearchTime] = useState(0);
  const [cached, setCached] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setQuery(searchQuery);
    setIsSearched(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data: SearchResult = await response.json();
      setResults(data.products);
      setAiInsight(data.aiInsight);
      setSearchTime(data.searchTime);
      setCached(data.cached);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      setAiInsight(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setQuery("");
    setResults([]);
    setAiInsight(null);
    setIsSearched(false);
    setSearchTime(0);
    setCached(false);
    setSelectedCategory("All");
  }, []);

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        results,
        aiInsight,
        isLoading,
        isSearched,
        searchTime,
        cached,
        search,
        clearSearch,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
}
