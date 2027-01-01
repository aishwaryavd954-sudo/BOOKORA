import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatINR } from '../utils/format';
import { BookCover } from './BookCover';

interface SearchBarProps {
  autoFocus?: boolean;
  onSelect?: () => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  autoFocus = false,
  onSelect,
  placeholder = 'Search by title, author, or category...',
  className = '',
}: SearchBarProps) {
  const { books } = useShop();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return books
      .filter(
        (b) =>
          b.title.toLowerCase().includes(trimmed) ||
          b.author.toLowerCase().includes(trimmed) ||
          b.category.toLowerCase().includes(trimmed)
      )
      .slice(0, 5);
  }, [books, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsOpen(false);
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    onSelect?.();
  };

  const handlePickBook = (bookId: string) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/book/${bookId}`);
    onSelect?.();
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#77736C]"
          strokeWidth={1.7}
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder={placeholder}
          aria-label="Search books"
          className="h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] pr-10 pl-10 text-sm text-[#242424] placeholder:text-[#77736C]/80 focus:border-[#173C35] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-3 flex h-6 w-6 items-center justify-center text-[#77736C] hover:text-[#242424]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {isOpen && query.trim().length > 0 && (
        <div
          className="absolute top-full right-0 left-0 z-50 mt-1 border border-[#E8E2D8] bg-[#FCFAF6] shadow-[0_18px_40px_-16px_rgba(23,60,53,0.22)]"
          role="listbox"
          aria-label="Search suggestions"
        >
          {suggestions.length > 0 ? (
            <>
              <ul className="divide-y divide-[#E8E2D8]">
                {suggestions.map((book) => (
                  <li key={book.id}>
                    <button
                      type="button"
                      onClick={() => handlePickBook(book.id)}
                      className="flex w-full items-center gap-3.5 px-4 py-3 text-left transition-colors hover:bg-[#F8F5EF]"
                    >
                      <div className="w-10 shrink-0">
                        <BookCover book={book} size="sm" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-[#242424]">
                          {book.title}
                        </p>
                        <p className="truncate text-xs text-[#77736C]">
                          {book.author} · {book.category}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#173C35] tabular-nums">
                        {formatINR(book.price)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex w-full items-center justify-between border-t border-[#E8E2D8] bg-[#F8F5EF] px-4 py-2.5 text-xs font-medium text-[#173C35] transition-colors hover:bg-[#EFEAE0]"
              >
                <span>See all results for "{query.trim()}"</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="px-4 py-6 text-center text-sm text-[#77736C]">
              No books found matching "{query.trim()}". Try searching for Fiction, Mystery, or an author name.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
