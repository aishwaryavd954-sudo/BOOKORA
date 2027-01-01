import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/format';
import { BookCover } from '../components/BookCover';

export function Cart() {
  useDocumentTitle('Shopping Cart');
  const {
    books,
    cart,
    cartSubtotal,
    cartMrpTotal,
    cartSavings,
    shippingFee,
    cartTotal,
    freeShippingThreshold,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  const detailedItems = cart
    .map((item) => {
      const book = books.find((b) => b.id === item.bookId);
      return book ? { ...item, book } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <main className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E8E2D8] pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
              Your Selection
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
              Shopping Cart
            </h1>
          </div>
          {detailedItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-[#77736C] hover:text-[#8C2D2D]"
            >
              Clear cart
            </button>
          )}
        </div>

        {detailedItems.length === 0 ? (
          <div className="mx-auto max-w-md py-24 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#E8E2D8] bg-[#F8F5EF] text-[#173C35]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#242424]">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
              Explore our curated shelves to discover stories, essays, and collector editions worth keeping.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center gap-2 bg-[#173C35] px-7 text-sm font-medium text-[#F8F5EF] hover:bg-[#102B26]"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Cart line items */}
            <div className="divide-y divide-[#E8E2D8] border-y border-[#E8E2D8] lg:col-span-8">
              {detailedItems.map(({ book, quantity }) => (
                <div key={book.id} className="flex gap-5 py-6 sm:gap-6">
                  <Link to={`/book/${book.id}`} className="w-20 shrink-0 sm:w-24">
                    <BookCover book={book} size="sm" />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row">
                    <div className="min-w-0">
                      <p className="text-xs text-[#77736C]">
                        {book.category} · {book.format}
                      </p>
                      <Link
                        to={`/book/${book.id}`}
                        className="mt-1 block font-display text-lg font-semibold leading-snug text-[#242424] hover:text-[#173C35]"
                      >
                        {book.title}
                      </Link>
                      <p className="mt-0.5 text-sm text-[#77736C]">{book.author}</p>
                      <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                        <span className="text-sm font-semibold text-[#173C35]">
                          {formatINR(book.price)}
                        </span>
                        {book.originalPrice > book.price && (
                          <span className="text-xs text-[#77736C] line-through">
                            {formatINR(book.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="text-right tabular-nums">
                        <p className="text-base font-semibold text-[#242424]">
                          {formatINR(book.price * quantity)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-9 items-center border border-[#E8E2D8] bg-[#FCFAF6]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(book.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${book.title}`}
                            className="flex h-full w-9 items-center justify-center text-[#242424] hover:bg-[#F8F5EF]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(book.id, quantity + 1)}
                            aria-label={`Increase quantity of ${book.title}`}
                            className="flex h-full w-9 items-center justify-center text-[#242424] hover:bg-[#F8F5EF]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(book.id)}
                          aria-label={`Remove ${book.title}`}
                          className="flex h-9 w-9 items-center justify-center text-[#77736C] transition-colors hover:text-[#8C2D2D]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="border border-[#E8E2D8] bg-[#F8F5EF] p-6 sm:p-7 lg:col-span-4 lg:sticky lg:top-28">
              <h2 className="font-display text-xl font-semibold text-[#173C35]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-3 border-b border-[#E8E2D8] pb-5 text-sm tabular-nums">
                <div className="flex justify-between text-[#77736C]">
                  <span>Total MRP</span>
                  <span>{formatINR(cartMrpTotal)}</span>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between text-[#173C35]">
                    <span>Catalogue Discount</span>
                    <span>−{formatINR(cartSavings)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#242424]">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#77736C]">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between tabular-nums">
                <span className="text-sm font-semibold text-[#242424]">Total</span>
                <span className="text-2xl font-semibold text-[#173C35]">
                  {formatINR(cartTotal)}
                </span>
              </div>

              {amountToFreeShipping > 0 ? (
                <p className="mt-3 text-xs text-[#77736C] tabular-nums">
                  Add {formatINR(amountToFreeShipping)} more to qualify for free delivery across India.
                </p>
              ) : (
                <p className="mt-3 text-xs font-medium text-[#173C35]">
                  Your order qualifies for complimentary shipping.
                </p>
              )}

              <Link
                to="/checkout"
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[#173C35] text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/shop"
                className="mt-3 flex h-11 w-full items-center justify-center border border-[#E8E2D8] bg-[#FCFAF6] text-xs font-medium text-[#242424] transition-colors hover:border-[#173C35] hover:text-[#173C35]"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
