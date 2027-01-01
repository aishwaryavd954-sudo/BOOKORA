import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, CATEGORY_NAMES } from '../data/books';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BookCard } from '../components/BookCard';
import { SearchBar } from '../components/SearchBar';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const COLLECTION_LABELS: Record<string, string> = {
  bestsellers: 'Best Sellers',
  new: 'New Arrivals',
  trending: 'Trending Books',
  recommended: 'Recommended Books',
  offers: 'Special Offers',
};

const PAGE_SIZE = 9;

export function Shop() {
  useDocumentTitle('Shop All Books');
  const { books } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';
  const initialCollection = searchParams.get('collection') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [queryText, setQueryText] = useState<string>(initialQuery);
  const [selectedCollection, setSelectedCollection] = useState<string>(initialCollection);
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params into local state when navigating from header/footer links
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setQueryText(searchParams.get('q') || '');
    setSelectedCollection(searchParams.get('collection') || '');
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setQueryText('');
    setSelectedCollection('');
    setMaxPrice(1500);
    setMinRating(0);
    setSortBy('popular');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const filteredBooks = useMemo(() => {
    const q = queryText.trim().toLowerCase();

    const list = books.filter((book) => {
      if (selectedCategory !== 'All' && book.category !== selectedCategory) return false;
      if (selectedCollection === 'bestsellers' && !book.isBestSeller) return false;
      if (selectedCollection === 'new' && !book.isNewArrival) return false;
      if (selectedCollection === 'trending' && !book.isTrending) return false;
      if (selectedCollection === 'recommended' && !book.isRecommended) return false;
      if (selectedCollection === 'offers' && !book.isSpecialOffer) return false;
      if (book.price > maxPrice) return false;
      if (book.rating < minRating) return false;
      if (q) {
        const hay = `${book.title} ${book.author} ${book.category} ${book.publisher}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
    }

    return sorted;
  }, [books, selectedCategory, selectedCollection, queryText, maxPrice, minRating, sortBy]);

  const visibleBooks = filteredBooks.slice(0, visibleCount);
  const hasMore = visibleBooks.length < filteredBooks.length;

  const headingTitle = selectedCollection
    ? COLLECTION_LABELS[selectedCollection] || 'All Books'
    : selectedCategory !== 'All'
      ? selectedCategory
      : queryText
        ? `Results for "${queryText}"`
        : 'All Books';

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    Boolean(selectedCollection) ||
    Boolean(queryText) ||
    maxPrice < 1500 ||
    minRating > 0;

  const FilterControls = (
    <div className="space-y-8">
      {/* Collections */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.14em] text-[#242424] uppercase">
          Collections
        </h3>
        <ul className="mt-3 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateParam('collection', '')}
              className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                !selectedCollection
                  ? 'font-semibold text-[#173C35]'
                  : 'text-[#77736C] hover:text-[#173C35]'
              }`}
            >
              <span>All Editions</span>
              <span className="text-xs tabular-nums text-[#77736C]">{books.length}</span>
            </button>
          </li>
          {Object.entries(COLLECTION_LABELS).map(([key, label]) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => updateParam('collection', key)}
                className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                  selectedCollection === key
                    ? 'font-semibold text-[#173C35]'
                    : 'text-[#77736C] hover:text-[#173C35]'
                }`}
              >
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div id="categories" className="border-t border-[#E8E2D8] pt-6">
        <h3 className="text-xs font-semibold tracking-[0.14em] text-[#242424] uppercase">
          Categories
        </h3>
        <ul className="mt-3 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateParam('category', 'All')}
              className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                selectedCategory === 'All'
                  ? 'font-semibold text-[#173C35]'
                  : 'text-[#77736C] hover:text-[#173C35]'
              }`}
            >
              <span>All Categories</span>
            </button>
          </li>
          {CATEGORY_NAMES.map((cat) => {
            const count = books.filter((b) => b.category === cat).length;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => updateParam('category', cat)}
                  className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                    selectedCategory === cat
                      ? 'font-semibold text-[#173C35]'
                      : 'text-[#77736C] hover:text-[#173C35]'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-xs tabular-nums text-[#77736C]">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#E8E2D8] pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#242424] uppercase">
            Max Price
          </h3>
          <span className="text-xs font-medium text-[#173C35] tabular-nums">
            ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={300}
          max={1500}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in Indian Rupees"
          className="mt-3 w-full accent-[#173C35]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#77736C] tabular-nums">
          <span>₹300</span>
          <span>₹1,500</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-t border-[#E8E2D8] pt-6">
        <h3 className="text-xs font-semibold tracking-[0.14em] text-[#242424] uppercase">
          Minimum Rating
        </h3>
        <div className="mt-3 space-y-1.5">
          {[0, 4.5, 4.7, 4.8].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setMinRating(val)}
              className={`block w-full py-1 text-left text-sm transition-colors ${
                minRating === val
                  ? 'font-semibold text-[#173C35]'
                  : 'text-[#77736C] hover:text-[#173C35]'
              }`}
            >
              {val === 0 ? 'All ratings' : `${val.toFixed(1)} stars & above`}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-[#E8E2D8] pt-6">
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#173C35] hover:text-[#A68650]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset all filters</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <main className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        {/* Page heading & live search */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E8E2D8] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
              BOOKORA Catalogue
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
              {headingTitle}
            </h1>
            <p className="mt-2 text-sm text-[#77736C] tabular-nums">
              Showing {visibleBooks.length} of {filteredBooks.length}{' '}
              {filteredBooks.length === 1 ? 'book' : 'books'}
            </p>
          </div>
          <div className="w-full max-w-md">
            <SearchBar />
          </div>
        </div>

        {/* Category horizontal quick filter strip (compact desktop/tablet navigation) */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[#E8E2D8] py-4">
          <button
            type="button"
            onClick={() => updateParam('category', 'All')}
            className={`shrink-0 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#173C35] text-[#F8F5EF]'
                : 'border border-[#E8E2D8] bg-[#FCFAF6] text-[#77736C] hover:border-[#173C35] hover:text-[#173C35]'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => updateParam('category', c.name)}
              className={`shrink-0 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === c.name
                  ? 'bg-[#173C35] text-[#F8F5EF]'
                  : 'border border-[#E8E2D8] bg-[#FCFAF6] text-[#77736C] hover:border-[#173C35] hover:text-[#173C35]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Toolbar for mobile filters & sorting */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-10 items-center gap-2 border border-[#E8E2D8] bg-[#FCFAF6] px-4 text-xs font-medium text-[#242424] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>

          <div className="hidden lg:block text-xs text-[#77736C]">
            {queryText ? (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                className="inline-flex items-center gap-1.5 text-[#173C35] hover:underline"
              >
                <span>Clear search "{queryText}"</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span>Refine by collection, category, price, or rating</span>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label htmlFor="sort-select" className="text-xs text-[#77736C] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 border border-[#E8E2D8] bg-[#FCFAF6] px-3 text-xs font-medium text-[#242424] focus:border-[#173C35] focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="newest">Newest Arrivals</option>
              <option value="rating">Customer Ratings</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Main 2-column layout */}
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Desktop sidebar filters */}
          <aside aria-label="Catalogue filters" className="hidden lg:block">
            {FilterControls}
          </aside>

          {/* Product grid */}
          <div>
            {visibleBooks.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-12 flex flex-col items-center gap-3">
                    <p className="text-xs text-[#77736C] tabular-nums">
                      You have viewed {visibleBooks.length} of {filteredBooks.length} books
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="h-11 border border-[#173C35] px-8 text-sm font-medium text-[#173C35] transition-colors hover:bg-[#173C35] hover:text-[#F8F5EF]"
                    >
                      Load More Books
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="border border-[#E8E2D8] bg-[#F8F5EF] px-6 py-20 text-center">
                <h2 className="font-display text-2xl font-semibold text-[#173C35]">
                  No books match your selection
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#77736C]">
                  Try broadening your price range, clearing the search term, or browsing another category.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-11 bg-[#173C35] px-6 text-sm font-medium text-[#F8F5EF] hover:bg-[#102B26]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="h-full w-full max-w-xs overflow-y-auto bg-[#FCFAF6] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-4">
              <h2 className="font-display text-xl font-semibold text-[#173C35]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center text-[#77736C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">{FilterControls}</div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 h-11 w-full bg-[#173C35] text-sm font-medium text-[#F8F5EF]"
            >
              Show {filteredBooks.length} Books
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
