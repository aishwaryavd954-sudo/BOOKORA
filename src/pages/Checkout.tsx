import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Info, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/format';
import type { OrderRecord } from '../types';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  paymentMethod: 'cod' | 'upi-demo' | 'card-demo';
}

const INITIAL_FORM: CheckoutForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  paymentMethod: 'cod',
};

const PAYMENT_LABELS: Record<CheckoutForm['paymentMethod'], string> = {
  cod: 'Cash on Delivery (Demo)',
  'upi-demo': 'UPI Payment (Demo)',
  'card-demo': 'Credit / Debit Card (Demo)',
};

export function Checkout() {
  useDocumentTitle('Checkout');
  const {
    books,
    cart,
    cartSubtotal,
    cartSavings,
    shippingFee,
    cartTotal,
    placeDemoOrder,
    demoUser,
  } = useShop();

  const [form, setForm] = useState<CheckoutForm>({
    ...INITIAL_FORM,
    fullName: demoUser?.fullName || '',
    email: demoUser?.email || '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const detailedItems = cart
    .map((item) => {
      const book = books.find((b) => b.id === item.bookId);
      return book ? { ...item, book } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const updateField = <K extends keyof CheckoutForm>(field: K, value: CheckoutForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof CheckoutForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[0-9+\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.address.trim().length < 8) {
      next.address = 'Please enter your complete shipping address.';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{5,6}$/.test(form.postalCode.trim())) {
      next.postalCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (detailedItems.length === 0) return;
    if (!validate()) return;

    const record = placeDemoOrder({
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      paymentMethod: PAYMENT_LABELS[form.paymentMethod],
    });
    setConfirmedOrder(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-6">
          <div className="border border-[#E8E2D8] bg-[#FCFAF6] p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#173C35]">
              <CheckCircle2 className="h-7 w-7 shrink-0" strokeWidth={1.7} />
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                  Demo Order Confirmed
                </p>
                <h1 className="font-display text-2xl font-semibold sm:text-3xl">
                  Order {confirmedOrder.id}
                </h1>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#77736C]">
              Thank you, <span className="font-medium text-[#242424]">{confirmedOrder.customerName}</span>. This demonstration order receipt has been saved locally in your browser. No real charge was made and no shipment has been dispatched.
            </p>

            <div className="mt-6 border-y border-[#E8E2D8] py-5">
              <h2 className="text-xs font-semibold tracking-[0.12em] text-[#242424] uppercase">
                Order Items
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {confirmedOrder.items.map((item) => (
                  <li key={item.bookId} className="flex justify-between gap-4 tabular-nums">
                    <span className="text-[#242424]">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="font-medium text-[#173C35]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-5 space-y-2 text-sm tabular-nums">
              <div className="flex justify-between text-[#77736C]">
                <dt>Payment Method</dt>
                <dd className="text-[#242424]">{confirmedOrder.paymentMethod}</dd>
              </div>
              <div className="flex justify-between text-[#77736C]">
                <dt>Destination</dt>
                <dd className="text-[#242424]">
                  {confirmedOrder.city}, {confirmedOrder.state}
                </dd>
              </div>
              <div className="flex justify-between pt-2 text-base font-semibold text-[#173C35]">
                <dt>Total Amount</dt>
                <dd>{formatINR(confirmedOrder.total)}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex h-11 items-center bg-[#173C35] px-6 text-sm font-medium text-[#F8F5EF] hover:bg-[#102B26]"
              >
                Continue Browsing
              </Link>
              <Link
                to="/"
                className="inline-flex h-11 items-center border border-[#E8E2D8] px-6 text-sm font-medium text-[#242424] hover:border-[#173C35]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#173C35]">
          No items to check out
        </h1>
        <p className="mt-3 text-sm text-[#77736C]">
          Add a book to your shopping cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-11 items-center gap-2 bg-[#173C35] px-6 text-sm font-medium text-[#F8F5EF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Explore Books</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="border-b border-[#E8E2D8] pb-6">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77736C] hover:text-[#173C35]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Cart</span>
          </Link>
          <h1 className="mt-3 font-display text-3xl font-semibold text-[#173C35] sm:text-4xl">
            Checkout
          </h1>
        </div>

        {/* Clear Demo Notice */}
        <div className="mt-6 flex items-start gap-3 border border-[#C5A46D]/45 bg-[#F8F5EF] px-4 py-3 text-xs leading-relaxed text-[#242424]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A68650]" />
          <p>
            <strong>Demo Checkout Mode:</strong> This storefront demonstrates the full checkout flow without collecting card numbers, UPI PINs, or real payments. Orders are saved locally in your browser.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Shipping & Payment Fields */}
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-display text-xl font-semibold text-[#242424]">
                Contact &amp; Shipping Details
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-[#242424]">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Aishwarya Nair"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-medium text-[#242424]">
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#242424]">
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#242424]">
                    Shipping Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="House / flat number, street name, landmark"
                    className="mt-1.5 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.address && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.address}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-city" className="block text-xs font-medium text-[#242424]">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Bengaluru"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.city && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-state" className="block text-xs font-medium text-[#242424]">
                    State
                  </label>
                  <input
                    id="checkout-state"
                    type="text"
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    placeholder="Karnataka"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.state && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-pin" className="block text-xs font-medium text-[#242424]">
                    Postal / PIN Code
                  </label>
                  <input
                    id="checkout-pin"
                    type="text"
                    inputMode="numeric"
                    value={form.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    placeholder="560038"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] tabular-nums focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-[#8C2D2D]">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </section>

            <section className="border-t border-[#E8E2D8] pt-8">
              <h2 className="font-display text-xl font-semibold text-[#242424]">
                Payment Method
              </h2>
              <p className="mt-1 text-xs text-[#77736C]">
                Select a demonstration method below. No sensitive credentials are requested.
              </p>

              <div className="mt-4 space-y-3">
                {(
                  [
                    {
                      id: 'cod',
                      label: 'Cash on Delivery (Demo)',
                      desc: 'Simulated pay-on-delivery confirmation.',
                    },
                    {
                      id: 'upi-demo',
                      label: 'UPI Payment (Demo)',
                      desc: 'Ready for Razorpay / Stripe UPI gateway integration.',
                    },
                    {
                      id: 'card-demo',
                      label: 'Credit / Debit Card (Demo)',
                      desc: 'Simulated card checkout — no card details collected.',
                    },
                  ] as const
                ).map((method) => {
                  const selected = form.paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                        selected
                          ? 'border-[#173C35] bg-[#F8F5EF]'
                          : 'border-[#E8E2D8] bg-[#FCFAF6] hover:border-[#C5A46D]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={selected}
                        onChange={() => updateField('paymentMethod', method.id)}
                        className="mt-1 accent-[#173C35]"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#242424]">{method.label}</p>
                        <p className="mt-0.5 text-xs text-[#77736C]">{method.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="border border-[#E8E2D8] bg-[#F8F5EF] p-6 sm:p-7 lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-semibold text-[#173C35]">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-[#E8E2D8] border-y border-[#E8E2D8]">
              {detailedItems.map(({ book, quantity }) => (
                <li key={book.id} className="flex items-start justify-between gap-4 py-3.5 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[#242424] line-clamp-1">{book.title}</p>
                    <p className="text-xs text-[#77736C]">
                      {book.author} · Qty {quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-[#242424] tabular-nums">
                    {formatINR(book.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#77736C]">
                <span>Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              {cartSavings > 0 && (
                <div className="flex justify-between text-[#173C35]">
                  <span>Discount Savings</span>
                  <span>−{formatINR(cartSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#77736C]">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E8E2D8] pt-3 text-base font-semibold text-[#173C35]">
                <span>Total Amount</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[#173C35] text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
            >
              <Lock className="h-4 w-4" strokeWidth={1.8} />
              <span>Place Demo Order — {formatINR(cartTotal)}</span>
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}
