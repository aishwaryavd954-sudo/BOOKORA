import React, { useState } from 'react';
import { Eye, EyeOff, Info, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/format';

export function Login() {
  useDocumentTitle('Sign In');
  const { demoUser, signInDemo, signOutDemo, orders } = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const derivedName = email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Reader';
    const capitalized = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    // Password is intentionally never stored anywhere in state or localStorage.
    signInDemo(capitalized, email.trim());
    setPassword('');
  };

  if (demoUser) {
    return (
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-6">
          <div className="border border-[#E8E2D8] bg-[#FCFAF6] p-8 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8E2D8] pb-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
                  Demo Profile
                </p>
                <h1 className="mt-1 font-display text-3xl font-semibold text-[#173C35]">
                  Welcome, {demoUser.fullName}
                </h1>
                <p className="mt-1 text-sm text-[#77736C]">{demoUser.email}</p>
              </div>
              <button
                type="button"
                onClick={signOutDemo}
                className="inline-flex h-10 items-center gap-2 border border-[#E8E2D8] px-4 text-xs font-medium text-[#242424] hover:border-[#173C35]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="mt-6 flex items-start gap-2.5 bg-[#F8F5EF] px-4 py-3 text-xs text-[#77736C]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
              <span>
                You are signed in using BOOKORA’s local demo interface. Passwords are never saved to browser storage. Connect Firebase Auth or a secure backend for production accounts.
              </span>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl font-semibold text-[#242424]">
                Recent Demo Orders
              </h2>
              {orders.length === 0 ? (
                <p className="mt-3 text-sm text-[#77736C]">
                  You have not placed any demo orders yet.{' '}
                  <Link to="/shop" className="font-medium text-[#173C35] underline">
                    Browse the catalogue
                  </Link>
                  .
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E8E2D8] border-y border-[#E8E2D8]">
                  {orders.map((order) => (
                    <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-4 text-sm">
                      <div>
                        <p className="font-medium text-[#242424]">{order.id}</p>
                        <p className="text-xs text-[#77736C]">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                          · {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                        </p>
                      </div>
                      <span className="font-semibold text-[#173C35] tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-16 lg:py-24">
      <div className="mx-auto max-w-md px-6">
        <div className="border border-[#E8E2D8] bg-[#FCFAF6] p-8 sm:p-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
            Reader Account · Demo
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35]">
            Sign In
          </h1>
          <p className="mt-2 text-sm text-[#77736C]">
            Explore the account interface. Passwords are validated locally and never stored.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#242424]">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="you@example.com"
                autoComplete="email"
                className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-medium text-[#242424]">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  placeholder="At least 6 characters"
                  autoComplete="current-password"
                  className="h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] pr-11 pl-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-0 right-0 flex h-11 w-11 items-center justify-center text-[#77736C] hover:text-[#242424]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="h-12 w-full bg-[#173C35] text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
            >
              Sign In (Demo)
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#77736C]">
            New to BOOKORA?{' '}
            <Link to="/register" className="font-medium text-[#173C35] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
