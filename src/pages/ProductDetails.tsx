import { useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getBookById, getRelatedBooks } from '../data/books';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR, getDiscountPercent } from '../utils/format';
import { BookCover } from '../components/BookCover';
import { BookCard } from '../components/BookCard';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const book = id ? getBookById(id) : undefined;
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [quantity, setQuantity] = useState(1);

  useDocumentTitle(book ? `${book.title} by ${book.author}` : 'Book Not Found');

  if (!book) {
    return (
      <main className="mx-auto max-w-[1200px] px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#173C35]">
          Book not found
        </h1>
        <p className="mt-3 text-sm text-[#77736C]">
          The edition you are looking for may have been moved or is no longer listed.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-11 items-center gap-2 bg-[#173C35] px-6 text-sm font-medium text-[#F8F5EF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Shop</span>
        </Link>
      </main>
    );
  }

  const saved = isInWishlist(book.id);
  const discount = getDiscountPercent(book.originalPrice, book.price);
  const related = getRelatedBooks(book, 3);
  const inStock = book.stock > 0;

  return (
    <main className="py-10 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#77736C]">
          <Link to="/" className="hover:text-[#173C35]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="hover:text-[#173C35]">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(book.category)}`}
            className="hover:text-[#173C35]"
          >
            {book.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#242424]">{book.title}</span>
        </nav>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left gallery column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="group flex flex-col items-center justify-center border border-[#E8E2D8] pedestal-well p-10 sm:p-14">
              <div className="w-full max-w-[300px] transition-transform duration-500 ease-out hover:[transform:perspective(1000px)_rotateY(-6deg)_translateY(-4px)]">
                <BookCover book={book} size="lg" />
              </div>
              <div
                aria-hidden="true"
                className="mt-5 h-3 w-[220px] rounded-[100%] bg-[#173C35]/18 blur-[8px]"
              />
            </div>
          </div>

          {/* Right contiguous purchase details */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736C]">
              <span>{book.category}</span>
              <span aria-hidden="true">·</span>
              <span>{book.format}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#242424] tabular-nums">
                <Star className="h-3.5 w-3.5 text-[#C5A46D]" fill="#C5A46D" />
                {book.rating.toFixed(1)} ({book.reviewsCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#173C35] sm:text-4xl lg:text-[42px]">
              {book.title}
            </h1>
            {book.subtitle && (
              <p className="mt-2 font-display text-lg italic text-[#77736C]">
                {book.subtitle}
              </p>
            )}
            <p className="mt-3 text-base text-[#242424]">
              by <span className="font-medium">{book.author}</span>
            </p>

            {/* Pricing */}
            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-[#E8E2D8] py-5 tabular-nums">
              <span className="text-3xl font-semibold text-[#173C35]">
                {formatINR(book.price)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-base text-[#77736C] line-through">
                    {formatINR(book.originalPrice)}
                  </span>
                  <span className="text-sm font-medium text-[#173C35]">
                    Save {discount}%
                  </span>
                </>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#173C35]">
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                {inStock ? `In stock (${book.stock} available)` : 'Out of stock'}
              </span>
            </div>

            {/* Description */}
            <p className="mt-6 max-w-[65ch] text-[15px] leading-relaxed text-[#242424]/85">
              {book.description}
            </p>

            {/* Quantity & Action buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex h-12 w-fit items-center border border-[#E8E2D8] bg-[#FCFAF6]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center text-[#242424] hover:bg-[#F8F5EF]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(book.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center text-[#242424] hover:bg-[#F8F5EF]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() => addToCart(book.id, quantity)}
                className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#173C35] px-8 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
                <span>Add to Cart — {formatINR(book.price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(book.id)}
                className={`flex h-12 items-center justify-center gap-2 border px-5 text-sm font-medium transition-colors ${
                  saved
                    ? 'border-[#173C35] bg-[#173C35]/5 text-[#173C35]'
                    : 'border-[#E8E2D8] bg-[#FCFAF6] text-[#242424] hover:border-[#173C35] hover:text-[#173C35]'
                }`}
              >
                <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.8} />
                <span className="sm:hidden lg:inline">{saved ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <p className="mt-4 text-xs text-[#77736C]">
              Free delivery across India on orders over ₹999 · Carefully gift-packed upon request.
            </p>

            {/* Bibliographic specifications */}
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[#E8E2D8] pt-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[#77736C]">Publisher</dt>
                <dd className="mt-1 font-medium text-[#242424]">{book.publisher}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77736C]">ISBN</dt>
                <dd className="mt-1 font-medium text-[#242424] tabular-nums">{book.isbn}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77736C]">Language</dt>
                <dd className="mt-1 font-medium text-[#242424]">{book.language}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77736C]">Pages</dt>
                <dd className="mt-1 font-medium text-[#242424] tabular-nums">{book.pages}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77736C]">Format</dt>
                <dd className="mt-1 font-medium text-[#242424]">{book.format}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77736C]">Published</dt>
                <dd className="mt-1 font-medium text-[#242424] tabular-nums">
                  {new Date(book.publishedDate).toLocaleDateString('en-IN', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Related Books */}
        <section className="mt-24 border-t border-[#E8E2D8] pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                You May Also Enjoy
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#242424]">
                Related Books
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-[#173C35] hover:underline">
              Browse all
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
