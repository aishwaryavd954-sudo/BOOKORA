import { useMemo, useState } from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/books';
import { EDITORIAL_IMAGES } from '../data/assets';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/format';
import { BookCard } from '../components/BookCard';
import { BookCover } from '../components/BookCover';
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

const READER_NOTES = [
  {
    quote:
      'Every parcel feels like receiving a gift from a thoughtful friend. The editions are stunning and the curation never misses.',
    name: 'Anjali Menon',
    detail: 'Reader, Kochi',
  },
  {
    quote:
      'I found three debut Indian novels here that I had never seen in chain stores. It has become my quiet weekend ritual.',
    name: 'Siddharth Rao',
    detail: 'Architect, Bengaluru',
  },
  {
    quote:
      'Clean, calm, and deeply considered. Finally an online bookstore that treats books like objects worth keeping.',
    name: 'Kavya Deshpande',
    detail: 'Editor, Pune',
  },
];

export function Home() {
  useDocumentTitle('Discover Your Next Favourite Book');
  const { books, addToCart } = useShop();
  const [activeTab, setActiveTab] = useState<ShelfTab>('bestsellers');

  const featuredSpot = books.find((b) => b.id === 'bk-03') || books[0];
  const heroHighlight = books.find((b) => b.id === 'bk-01') || books[0];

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
      {/* Editorial Hero Section */}
      <section className="hero-editorial-bg border-b border-[#E8E2D8]">
        <div className="mx-auto grid max-w-[1280px] items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-6 lg:py-24 lg:pr-12 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C5A46D]" />
                <p className="text-xs font-medium tracking-[0.18em] text-[#77736C] uppercase">
                  Curated Online Bookstore
                </p>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.6rem,4.7vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#173C35]">
                Discover <span className="italic font-medium text-[#A68650]">Stories.</span>{' '}
                Explore Worlds.
              </h1>

              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#77736C]">
                Your next favourite book is just a page away. Explore a thoughtfully curated collection of books that inspire, educate, and entertain.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex h-12 items-center gap-2.5 bg-[#173C35] px-7 text-sm font-medium tracking-[0.02em] whitespace-nowrap text-[#F8F5EF] shadow-[0_12px_24px_-12px_rgba(23,60,53,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#102B26]"
                >
                  <span>Explore Books</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Link>
                <Link
                  to="/shop?collection=bestsellers"
                  className="inline-flex h-12 items-center border border-[#173C35]/35 bg-[#FCFAF6]/70 px-7 text-sm font-medium whitespace-nowrap text-[#173C35] transition-colors hover:border-[#173C35] hover:bg-[#FCFAF6]"
                >
                  Discover Best Sellers
                </Link>
              </div>

              {/* Subtle quiet collection metrics */}
              <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#E8E2D8] pt-6">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#173C35] tabular-nums">
                    {books.length}+
                  </p>
                  <p className="mt-0.5 text-xs text-[#77736C]">Curated Titles</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#173C35] tabular-nums">
                    10
                  </p>
                  <p className="mt-0.5 text-xs text-[#77736C]">Literary Genres</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#173C35] tabular-nums">
                    ₹999
                  </p>
                  <p className="mt-0.5 text-xs text-[#77736C]">Free Delivery Above</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative min-h-[380px] overflow-hidden lg:col-span-6 lg:min-h-[600px]">
            <img
              src={EDITORIAL_IMAGES.hero}
              alt="Curated stack of cloth-bound hardcover books in deep forest green, warm ivory, and muted gold"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B26]/35 via-transparent to-transparent" />

            {/* Layered physical edition spotlight card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-5 bottom-5 left-5 sm:right-auto sm:bottom-7 sm:left-7 sm:w-[290px]"
            >
              <Link
                to={`/book/${heroHighlight.id}`}
                className="group flex items-center gap-4 border border-[#E8E2D8]/80 bg-[#FCFAF6]/95 p-3.5 shadow-[0_22px_45px_-16px_rgba(16,43,38,0.45)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="w-[62px] shrink-0">
                  <BookCover book={heroHighlight} size="sm" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-[#A68650] uppercase">
                    Featured Edition
                  </p>
                  <p className="mt-1 truncate font-display text-sm font-semibold text-[#173C35] group-hover:text-[#A68650]">
                    {heroHighlight.title}
                  </p>
                  <p className="truncate text-xs text-[#77736C]">{heroHighlight.author}</p>
                  <p className="mt-1.5 text-xs font-semibold text-[#242424] tabular-nums">
                    {formatINR(heroHighlight.price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curated Books Showcase with Segmented Tabs */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E8E2D8] pb-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A46D]" />
                <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                  Curated Selection
                </p>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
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
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-[#173C35] text-[#F8F5EF] shadow-xs'
                        : 'text-[#77736C] hover:bg-[#F8F5EF] hover:text-[#173C35]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </motion.div>

          <div className="mt-12 flex justify-center">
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

      {/* Editor's Pick — High-Contrast Deep Forest Green Showcase */}
      <section className="forest-editorial-bg overflow-hidden py-20 text-[#F8F5EF] lg:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex justify-center lg:col-span-5">
            <Link
              to={`/book/${featuredSpot.id}`}
              className="group relative block w-full max-w-[270px] transition-transform duration-500 ease-out hover:[transform:perspective(1000px)_rotateY(-8deg)_translateY(-6px)] sm:max-w-[300px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[#C5A46D]/15 blur-2xl"
              />
              <BookCover book={featuredSpot} size="lg" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C5A46D]" />
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A46D] uppercase">
                Editor’s Pick of the Season
              </p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              {featuredSpot.title}
            </h2>
            <p className="mt-2 font-display text-lg italic text-[#C5A46D]">
              by {featuredSpot.author}
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#F8F5EF]/80">
              {featuredSpot.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F8F5EF]/75 tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#F8F5EF]">
                <Star className="h-3.5 w-3.5 text-[#C5A46D]" fill="#C5A46D" />
                {featuredSpot.rating.toFixed(1)} ({featuredSpot.reviewsCount} reviews)
              </span>
              <span aria-hidden="true">·</span>
              <span>{featuredSpot.format}</span>
              <span aria-hidden="true">·</span>
              <span>{featuredSpot.pages} pages</span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => addToCart(featuredSpot.id, 1)}
                className="inline-flex h-12 items-center gap-2.5 bg-[#C5A46D] px-7 text-sm font-semibold whitespace-nowrap text-[#173C35] transition-colors hover:bg-[#D5B783]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
                <span>Add to Cart — {formatINR(featuredSpot.price)}</span>
              </button>
              <Link
                to={`/book/${featuredSpot.id}`}
                className="inline-flex h-12 items-center border border-[#F8F5EF]/30 px-6 text-sm font-medium whitespace-nowrap text-[#F8F5EF] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                Read Details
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
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A46D]" />
                <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                  Browse by Subject
                </p>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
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

      {/* Promotional Editorial Banner */}
      <section className="relative overflow-hidden bg-[#173C35]">
        <img
          src={EDITORIAL_IMAGES.promoBanner}
          alt="Serene contemporary bookstore reading lounge with oak bookshelves and warm afternoon light"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-[460px] w-full object-cover object-center sm:h-[520px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B26]/90 via-[#173C35]/65 to-[#173C35]/18" />
        <div className="absolute inset-0 mx-auto flex max-w-[1280px] items-center px-6 lg:px-8">
          <div className="max-w-lg text-[#F8F5EF]">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C5A46D] uppercase">
              Seasonal Editions &amp; Gift Sets
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Stories Worth <span className="italic font-medium text-[#E5C996]">Sharing</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F8F5EF]/85">
              Save up to 30% on selected clothbound hardcovers and reader favourites, thoughtfully wrapped and delivered across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/shop?collection=offers"
                className="inline-flex h-12 items-center gap-2 bg-[#C5A46D] px-7 text-sm font-semibold whitespace-nowrap text-[#173C35] transition-colors hover:bg-[#D5B783]"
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

      {/* Reader Notes (Restrained Editorial Voices) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.16em] text-[#77736C] uppercase">
              Reader Notes
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
              From Our Shelves to Theirs
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {READER_NOTES.map((note) => (
              <figure
                key={note.name}
                className="flex flex-col justify-between border-t border-[#C5A46D]/60 pt-6"
              >
                <blockquote className="font-display text-lg leading-relaxed italic text-[#242424]">
                  “{note.quote}”
                </blockquote>
                <figcaption className="mt-5 text-xs text-[#77736C]">
                  <span className="font-semibold text-[#173C35]">{note.name}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{note.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
