import { useState } from 'react';
import { Instagram, Mail, MapPin, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';

type PolicyKey = 'privacy' | 'terms' | 'shipping' | null;

const POLICY_CONTENT: Record<Exclude<PolicyKey, null>, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'BOOKORA respects your privacy. This static frontend demonstration keeps your shopping cart, wishlist, and newsletter preference strictly in your browser’s local storage.',
      'No personal credentials, passwords, or payment card numbers are collected or transmitted to external servers. When connecting a production backend, replace demo handlers with encrypted HTTPS API calls and clear user consent workflows.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Prices across BOOKORA are listed in Indian Rupees (₹). Product entries, stock availability, and order receipts shown in this preview are illustrative sample catalogue data.',
      'Checkout operates in demonstration mode so you can explore the complete shopping experience without entering payment credentials.',
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    body: [
      'Orders placed above ₹999 qualify for complimentary standard delivery across India. Orders below ₹999 carry a flat ₹79 shipping fee.',
      'Books are carefully wrapped in protective kraft paper and recyclable board mailers, dispatching within 1–2 business days in a live store environment.',
    ],
  },
};

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  return (
    <>
      <footer className="border-t border-[#E8E2D8] bg-[#173C35] text-[#F8F5EF]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand column */}
            <div>
              <Link
                to="/"
                className="font-display text-2xl font-semibold tracking-[0.08em] text-[#F8F5EF]"
              >
                BOOKORA
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8F5EF]/75">
                A contemporary digital bookstore curating thoughtful fiction, non-fiction, classics, and modern reads for curious minds.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  aria-label="BOOKORA on Instagram"
                  className="flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/20 text-[#F8F5EF]/80 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.7} />
                </a>
                <Link
                  to="/contact"
                  aria-label="Email BOOKORA"
                  className="flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/20 text-[#F8F5EF]/80 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.7} />
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A46D] uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/80">
                <li>
                  <Link to="/shop" className="transition-colors hover:text-[#F8F5EF]">
                    Shop All Books
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?collection=bestsellers"
                    className="transition-colors hover:text-[#F8F5EF]"
                  >
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?collection=new"
                    className="transition-colors hover:text-[#F8F5EF]"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?collection=offers"
                    className="transition-colors hover:text-[#F8F5EF]"
                  >
                    Special Offers
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#F8F5EF]">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Support */}
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A46D] uppercase">
                Customer Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/80">
                <li>
                  <Link to="/cart" className="transition-colors hover:text-[#F8F5EF]">
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="transition-colors hover:text-[#F8F5EF]">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="transition-colors hover:text-[#F8F5EF]">
                    Account
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#F8F5EF]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('shipping')}
                    className="transition-colors hover:text-[#F8F5EF]"
                  >
                    Shipping Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A46D] uppercase">
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#F8F5EF]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.7} />
                  <span>14 Indiranagar 12th Main, Bengaluru, Karnataka 560038</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.7} />
                  <span>hello@bookora.example</span>
                </li>
                <li className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.7} />
                  <span>+91 80 4120 8840</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F8F5EF]/15 pt-7 text-xs text-[#F8F5EF]/65 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} BOOKORA. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="transition-colors hover:text-[#F8F5EF]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="transition-colors hover:text-[#F8F5EF]"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('shipping')}
                className="transition-colors hover:text-[#F8F5EF]"
              >
                Shipping Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg border border-[#E8E2D8] bg-[#FCFAF6] p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="policy-modal-title"
                className="font-display text-2xl font-semibold text-[#173C35]"
              >
                {POLICY_CONTENT[activePolicy].title}
              </h2>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center text-[#77736C] hover:text-[#242424]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#77736C]">
              {POLICY_CONTENT[activePolicy].body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="bg-[#173C35] px-5 py-2.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#102B26]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
