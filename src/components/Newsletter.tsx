import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export function Newsletter() {
  const { newsletterSubscribed, subscribeNewsletter } = useShop();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(trimmed);
    setEmail('');
  };

  return (
    <section className="hero-editorial-bg border-t border-[#E8E2D8] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div aria-hidden="true" className="mx-auto mb-5 h-px w-16 subtle-rule-gold" />
          <p className="text-xs font-medium tracking-[0.16em] text-[#77736C] uppercase">
            The Reading Letter
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#173C35] sm:text-4xl">
            A Little More <span className="italic font-medium text-[#A68650]">Magic</span> in Your Inbox
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#77736C]">
            Receive seasonal reading lists, new arrival dispatches, and thoughtful essays from our editors once every two weeks.
          </p>

          {newsletterSubscribed ? (
            <div className="mt-8 inline-flex items-center gap-2.5 border border-[#173C35]/20 bg-[#FCFAF6] px-6 py-4 text-sm text-[#173C35]">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span>You are subscribed. Welcome to the BOOKORA reading circle.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(error)}
                  className="h-12 flex-1 border border-[#E8E2D8] bg-[#FCFAF6] px-4 text-sm text-[#242424] placeholder:text-[#77736C]/80 focus:border-[#173C35] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 bg-[#173C35] px-7 text-sm font-medium whitespace-nowrap text-[#F8F5EF] transition-colors hover:bg-[#102B26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173C35]"
                >
                  Subscribe
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2.5 text-left text-xs text-[#8C2D2D]">
                  {error}
                </p>
              )}
              <p className="mt-3 text-xs text-[#77736C]">
                No spam, ever. Demo preference is stored locally in your browser.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
