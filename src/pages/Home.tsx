import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/books';
import { EDITORIAL_IMAGES } from '../data/assets';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BookCard } from '../components/BookCard';
import { CategoryCard } from '../components/CategoryCard';
import { Newsletter } from '../components/Newsletter';

type ShelfTab = 'bestsellers' | 'new' | 'trending' | 'recommended' | 'offers';

const SHELF_TABS: { key: ShelfTab; label: string; link: string }[] = [
  { key: 'bestsellers', label: 'Best Sellers', link: '/shop?collection=bestsellers' },
  { key: 'new', label: 'New Arrivals', link: '/shop?collection=new' },
  { key: 'trending', label: 'Trending', link: '/shop?collection=trending' },
  { key: 'recommended', label: 'Recommended', link: '/shop?collection=recommended' },
  { key: 'offers', label: 'Special Offers', link: '/shop?collection=offers' },
];

export function Home() {
  useDocumentTitle('Discover Your Next Favourite Book');
  const { books } = useShop();
  const [activeTab, setActiveTab] = useState<ShelfTab>('bestsellers');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const book of books) {
      map[book.category] = (map[book.category] || 0) + 1;
    }
    return map;
  }, [books]);

  const activeBooks = useMemo(() => {
    switch (activeTab) {
      case 'new':
        return books.filter((b) => b.isNewArrival).slice(0, 6);
      case 'trending':
        return books.filter((b) => b.isTrending).slice(0, 6);
      case 'recommended':
        return books.filter((b) => b.isRecommended).slice(0, 6);
      case 'offers':
        return books.filter((b) => b.isSpecialOffer).slice(0, 6);
      case 'bestsellers':
      default:
        return books.filter((b) => b.isBestSeller).slice(0, 6);
    }
  }, [books, activeTab]);

  const currentTabInfo = SHELF_TABS.find((t) => t.key === activeTab) || SHELF_TABS[0];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-[#E8E2D8] bg-[#F8F5EF]">
        <div className="mx-auto grid max-w-[1280px] items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-6 lg:py-24 lg:pr-12 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="text-xs font-medium tracking-[0.16em] text-[#77736C] uppercase">
                Curated Online Bookstore
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#173C35]">
                Discover Stories. Explore Worlds.
              </h1>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#77736C]">
                Your next favourite book is just a page away. Explore a thoughtfully curated collection of books that inspire, educate, and entertain.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex h-12 items-center gap-2 bg-[#173C35] px-7 text-sm font-medium whitespace-nowrap text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
                >
                  <span>Explore Books</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Link>
                <Link
                  to="/shop?collection=bestsellers"
                  className="inline-flex h-12 items-center border border-[#173C35]/30 bg-transparent px-7 text-sm font-medium whitespace-nowrap text-[#173C35] transition-colors hover:border-[#173C35] hover:bg-[#173C35]/5"
                >
                  Discover Best Sellers
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[540px]">
            <img
              src={EDITORIAL_IMAGES.hero}
              alt="Curated stack of cloth-bound hardcover books in deep forest green, warm ivory, and muted gold"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Curated Books Showcase with Segmented Tabs */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E8E2D8] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                Curated Selection
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#242424] sm:text-4xl">
                Featured Books
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Book collections"
              className="flex flex-wrap items-center gap-1"
            >
              {SHELF_TABS.map((tab) => {
                const isActive = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-[#173C35] text-[#F8F5EF]'
                        : 'text-[#77736C] hover:bg-[#F8F5EF] hover:text-[#173C35]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to={currentTabInfo.link}
              className="inline-flex items-center gap-2 border-b border-[#173C35] pb-1 text-sm font-medium text-[#173C35] transition-colors hover:border-[#C5A46D] hover:text-[#A68650]"
            >
              <span>View all {currentTabInfo.label.toLowerCase()}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Editorial Banner */}
      <section className="relative overflow-hidden bg-[#173C35]">
        <img
          src={EDITORIAL_IMAGES.promoBanner}
          alt="Serene contemporary bookstore reading lounge with oak bookshelves and warm afternoon light"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-[460px] w-full object-cover object-center sm:h-[500px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B26]/88 via-[#173C35]/62 to-[#173C35]/20" />
        <div className="absolute inset-0 mx-auto flex max-w-[1280px] items-center px-6 lg:px-8">
          <div className="max-w-lg text-[#F8F5EF]">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C5A46D] uppercase">
              Seasonal Editions &amp; Gift Sets
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Stories Worth Sharing
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F8F5EF]/85">
              Save up to 30% on selected clothbound hardcovers and reader favourites, thoughtfully wrapped and delivered across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop?collection=offers"
                className="inline-flex h-12 items-center gap-2 bg-[#C5A46D] px-7 text-sm font-medium whitespace-nowrap text-[#173C35] transition-colors hover:bg-[#D4B682]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
              <Link
                to="/about"
                className="border-b border-[#F8F5EF]/50 pb-0.5 text-sm font-medium text-[#F8F5EF] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="categories" className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                Browse by Subject
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#242424] sm:text-4xl">
                Featured Categories
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173C35] hover:text-[#A68650]"
            >
              <span>Explore full catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                count={categoryCounts[category.name] || 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
