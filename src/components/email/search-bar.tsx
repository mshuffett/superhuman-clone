"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";

export function SearchBar() {
  const { isSearching, setSearching, setSearchFilters, clearSearch, searchFilters } =
    useEmailStore();

  const [query, setQuery] = useState(searchFilters.query);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearching && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearching]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchFilters({ query });
    }, 200);
    return () => clearTimeout(timer);
  }, [query, setSearchFilters]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      if (query) {
        setQuery("");
        clearSearch();
      } else {
        setSearching(false);
      }
    }
  };

  const handleClear = () => {
    setQuery("");
    clearSearch();
    setSearching(false);
  };

  if (!isSearching) return null;

  return (
    <div className="border-b border-border bg-black/30 px-4 py-3 animate-fade-in">
      <div className="flex items-center gap-3">
        <Search className="w-5 h-5 text-white/40 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search emails... (by sender, subject, or content)"
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
        />
        <div className="flex items-center gap-2">
          <button
            className={cn(
              "p-1.5 rounded hover:bg-white/10 transition-colors",
              "text-white/40 hover:text-white/80"
            )}
            title="Advanced filters (coming soon)"
          >
            <Filter className="w-4 h-4" />
          </button>
          <button
            onClick={handleClear}
            className="p-1.5 rounded hover:bg-white/10 transition-colors text-white/40 hover:text-white/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search tips */}
      <div className="mt-2 flex items-center gap-4 text-xs text-white/30">
        <span>
          <kbd className="px-1 py-0.5 bg-white/10 rounded">esc</kbd> to close
        </span>
        <span>from:email</span>
        <span>to:email</span>
        <span>has:attachment</span>
        <span>is:unread</span>
      </div>
    </div>
  );
}
