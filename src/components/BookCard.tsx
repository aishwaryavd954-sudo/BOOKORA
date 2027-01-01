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
    <article className="group flex h-full flex-col border border-[#E8E2D8] bg-[#FCFAF6] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(23,60,53,0.18)]">
      {/* Cover showcase well */}
      <div className="relative bg-[#F8F5EF] px-7 pt-7 pb-6">
        <button
          type="button"
          onClick={() => toggleWishlist(book.id)}
          aria-label={saved ? `Remove ${book.title} from wishlist` : `Add ${book.title} to wishlist`}
          className={`absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173C35] ${
            saved
              ? 'border-[#173C35] bg-[#173C35] text-[#F8F5EF]'
              : 'border-[#E8E2D8] bg-[#FCFAF6]/90 text-[#77736C] hover:border-[#173C35] hover:text-[#173C35]'
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.7} />
        </button>

        <Link
          to={`/book/${book.id}`}
          className="mx-auto block max-w-[190px] transition-transform duration-200 ease-out group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173C35]"
        >
          <BookCover book={book} size="md" />
        </Link>
      </div>

      {/* Structured product metadata */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#77736C]">
          <span className="truncate">{book.category}</span>
          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums text-[#242424]">
            <Star className="h-3.5 w-3.5 text-[#C5A46D]" fill="#C5A46D" />
            {book.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/book/${book.id}`}
          className="mt-2 block font-display text-[17px] leading-snug font-semibold text-[#242424] transition-colors hover:text-[#173C35] line-clamp-1"
        >
          {book.title}
        </Link>
        <p className="mt-0.5 text-sm text-[#77736C] truncate">{book.author}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[16px] font-semibold text-[#242424]">
              {formatINR(book.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-xs text-[#77736C] line-through">
                  {formatINR(book.originalPrice)}
                </span>
                <span className="text-xs font-medium text-[#173C35]">
                  {discount}% off
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#E8E2D8] pt-3.5">
            <button
              type="button"
              onClick={() => addToCart(book.id, 1)}
              className="flex flex-1 items-center justify-center gap-2 bg-[#173C35] px-4 py-2.5 text-xs font-medium whitespace-nowrap text-[#F8F5EF] transition-colors hover:bg-[#102B26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173C35]"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span>Add to Cart</span>
            </button>
            <Link
              to={`/book/${book.id}`}
              className="flex shrink-0 items-center justify-center border border-[#E8E2D8] px-3.5 py-2.5 text-xs font-medium whitespace-nowrap text-[#242424] transition-colors hover:border-[#173C35] hover:text-[#173C35]"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
