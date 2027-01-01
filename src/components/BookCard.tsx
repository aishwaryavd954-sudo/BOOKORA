import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Book } from '../types';
import { useShop } from '../context/ShopContext';
import { formatINR, getDiscountPercent } from '../utils/format';
import { BookCover } from './BookCover';

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const saved = isInWishlist(book.id);
  const discount = getDiscountPercent(book.originalPrice, book.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[#E8E2D8] bg-[#FCFAF6] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C5A46D]/70 hover:shadow-[0_22px_42px_-20px_rgba(23,60,53,0.28)]">
      {/* Museum-lit pedestal cover showcase */}
      <div className="relative overflow-hidden pedestal-well px-8 pt-8 pb-7">
        {/* Subtle top-left edition kicker on collector/special titles */}
        {(book.isBestSeller || book.format === 'Collector Edition') && (
          <span className="absolute top-3.5 left-4 text-[10px] font-medium tracking-[0.14em] text-[#77736C] uppercase">
            {book.format === 'Collector Edition' ? 'Collector' : 'Bestseller'}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(book.id)}
          aria-label={saved ? `Remove ${book.title} from wishlist` : `Add ${book.title} to wishlist`}
          className={`absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173C35] ${
            saved
              ? 'border-[#173C35] bg-[#173C35] text-[#F8F5EF]'
              : 'border-[#E8E2D8] bg-[#FCFAF6]/90 text-[#77736C] hover:border-[#173C35] hover:text-[#173C35]'
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.7} />
        </button>

        <Link
          to={`/book/${book.id}`}
          className="relative mx-auto block max-w-[186px] transition-transform duration-300 ease-out group-hover:[transform:perspective(900px)_rotateY(-7deg)_translateY(-5px)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173C35]"
        >
          <BookCover book={book} size="md" />
        </Link>

        {/* Grounded elliptical contact shadow beneath book */}
        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-2.5 w-[148px] rounded-[100%] bg-[#173C35]/15 blur-[5px] transition-all duration-300 group-hover:w-[136px] group-hover:bg-[#173C35]/20"
        />
      </div>

      {/* Structured product metadata */}
      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#77736C]">
          <span className="truncate">{book.category}</span>
          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums text-[#242424]">
            <Star className="h-3.5 w-3.5 text-[#C5A46D]" fill="#C5A46D" />
            {book.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/book/${book.id}`}
          className="mt-2 block font-display text-[19px] leading-snug font-semibold text-[#173C35] transition-colors hover:text-[#A68650] line-clamp-1"
        >
          {book.title}
        </Link>
        <p className="mt-0.5 text-sm text-[#77736C] truncate">{book.author}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[17px] font-semibold text-[#242424]">
              {formatINR(book.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-xs text-[#77736C] line-through">
                  {formatINR(book.originalPrice)}
                </span>
                <span className="ml-auto text-[11px] font-semibold tracking-[0.04em] text-[#173C35]">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#E8E2D8] pt-3.5">
            <button
              type="button"
              onClick={() => addToCart(book.id, 1)}
              className="flex flex-1 items-center justify-center gap-2 bg-[#173C35] px-4 py-2.5 text-xs font-medium tracking-[0.02em] whitespace-nowrap text-[#F8F5EF] transition-all duration-200 hover:bg-[#102B26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173C35]"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span>Add to Cart</span>
            </button>
            <Link
              to={`/book/${book.id}`}
              className="flex shrink-0 items-center justify-center border border-[#E8E2D8] px-3.5 py-2.5 text-xs font-medium whitespace-nowrap text-[#242424] transition-colors hover:border-[#173C35] hover:text-[#173C35]"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
