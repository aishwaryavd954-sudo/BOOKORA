import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/format';
import { BookCover } from '../components/BookCover';

export function Wishlist() {
  useDocumentTitle('Saved Wishlist');
  const { books, wishlist, toggleWishlist, moveWishlistToCart } = useShop();

  const savedBooks = wishlist
    .map((id) => books.find((b) => b.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <main className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="border-b border-[#E8E2D8] pb-6">
          <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
            Personal Shelf
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
            Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#77736C] tabular-nums">
            {savedBooks.length} {savedBooks.length === 1 ? 'book' : 'books'} saved for later reading
          </p>
        </div>

        {savedBooks.length === 0 ? (
          <div className="mx-auto max-w-md py-24 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#E8E2D8] bg-[#F8F5EF] text-[#173C35]">
              <Heart className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#242424]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
              Tap the heart icon on any title to keep a personal reading list stored right in your browser.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center gap-2 bg-[#173C35] px-7 text-sm font-medium text-[#F8F5EF] hover:bg-[#102B26]"
            >
              <span>Explore Books</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedBooks.map((book) => (
              <article
                key={book.id}
                className="flex h-full flex-col border border-[#E8E2D8] bg-[#FCFAF6]"
              >
                <div className="bg-[#F8F5EF] px-8 py-7">
                  <Link to={`/book/${book.id}`} className="mx-auto block max-w-[175px]">
                    <BookCover book={book} size="md" />
                  </Link>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#77736C]">{book.category}</p>
                  <Link
                    to={`/book/${book.id}`}
                    className="mt-1 font-display text-lg font-semibold text-[#242424] hover:text-[#173C35]"
                  >
                    {book.title}
                  </Link>
                  <p className="text-sm text-[#77736C]">{book.author}</p>
                  <div className="mt-3 flex items-baseline gap-2 tabular-nums">
                    <span className="text-base font-semibold text-[#173C35]">
                      {formatINR(book.price)}
                    </span>
                    {book.originalPrice > book.price && (
                      <span className="text-xs text-[#77736C] line-through">
                        {formatINR(book.originalPrice)}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto flex items-center gap-2 border-t border-[#E8E2D8] pt-4">
                    <button
                      type="button"
                      onClick={() => moveWishlistToCart(book.id)}
                      className="flex h-10 flex-1 items-center justify-center gap-2 bg-[#173C35] text-xs font-medium text-[#F8F5EF] hover:bg-[#102B26]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Move to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(book.id)}
                      aria-label={`Remove ${book.title} from wishlist`}
                      className="flex h-10 w-10 items-center justify-center border border-[#E8E2D8] text-[#77736C] hover:border-[#8C2D2D] hover:text-[#8C2D2D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
