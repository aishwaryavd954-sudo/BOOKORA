import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { SearchBar } from './SearchBar';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Best Sellers', to: '/shop?collection=bestsellers' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const MOBILE_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Shop All Books', to: '/shop' },
  { label: 'Categories', to: '/shop#categories' },
  { label: 'Best Sellers', to: '/shop?collection=bestsellers' },
  { label: 'New Arrivals', to: '/shop?collection=new' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { cartCount, wishlistCount, bannerDismissed, dismissBanner, demoUser } = useShop();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FCFAF6]/95 backdrop-blur-sm border-b border-[#E8E2D8]">
      {/* Single slim dismissible announcement bar */}
      {!bannerDismissed && (
        <div className="relative bg-[#173C35] text-[#F8F5EF]">
          <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-center px-10 text-center text-[11px] font-medium tracking-[0.04em] sm:text-xs">
            <span className="truncate">
              Complimentary delivery across India on orders over ₹999
            </span>
          </div>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss announcement"
            className="absolute top-0 right-2 flex h-8 w-8 items-center justify-center text-[#F8F5EF]/75 transition-colors hover:text-[#F8F5EF]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Three-zone navigation bar */}
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            setSearchOpen(false);
          }}
          className="font-display text-2xl font-semibold tracking-[0.08em] text-[#173C35] whitespace-nowrap shrink-0"
        >
          BOOKORA
        </Link>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#77736C]"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#173C35] after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#173C35] after:transition-all after:duration-200 ${
                  isActive && !item.to.includes('?')
                    ? 'text-[#173C35] after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Compact interactive utility icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileOpen(false);
            }}
            aria-label={searchOpen ? 'Close search' : 'Search books'}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center text-[#242424] transition-colors hover:text-[#173C35]"
          >
            {searchOpen ? <X className="h-[19px] w-[19px]" strokeWidth={1.7} /> : <Search className="h-[19px] w-[19px]" strokeWidth={1.7} />}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative flex h-10 w-10 items-center justify-center text-[#242424] transition-colors hover:text-[#173C35]"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.7} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C5A46D] px-1 text-[10px] font-semibold leading-none text-[#173C35] tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to={demoUser ? '/login' : '/login'}
            aria-label={demoUser ? `Account (${demoUser.fullName})` : 'Account sign in'}
            className="hidden sm:flex h-10 w-10 items-center justify-center text-[#242424] transition-colors hover:text-[#173C35]"
          >
            <User className="h-[19px] w-[19px]" strokeWidth={1.7} />
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative flex h-10 items-center gap-1.5 px-2 text-[#242424] transition-colors hover:text-[#173C35]"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.7} />
            <span className="text-xs font-semibold tabular-nums">{cartCount}</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center text-[#242424] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.7} /> : <Menu className="h-5 w-5" strokeWidth={1.7} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-[#E8E2D8] bg-[#F8F5EF]"
          >
            <div className="mx-auto max-w-[760px] px-4 py-4 sm:px-6">
              <SearchBar autoFocus onSelect={() => setSearchOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t border-[#E8E2D8] bg-[#FCFAF6] md:hidden"
          >
            <div className="divide-y divide-[#E8E2D8] px-5 py-2">
              {MOBILE_NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-between text-sm font-medium text-[#242424] hover:text-[#173C35]"
                >
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 items-center gap-2 text-sm font-medium text-[#173C35]"
              >
                <User className="h-4 w-4" strokeWidth={1.7} />
                <span>{demoUser ? `${demoUser.fullName} (Demo)` : 'Sign In / Register'}</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
