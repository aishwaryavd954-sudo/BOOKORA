import React, { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Register() {
  useDocumentTitle('Create Account');
  const { signInDemo } = useShop();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Intentionally store only non-sensitive profile display info — never passwords.
    signInDemo(fullName.trim(), email.trim());
    setPassword('');
    setConfirmPassword('');
    navigate('/login');
  };

  return (
    <main className="py-16 lg:py-24">
      <div className="mx-auto max-w-md px-6">
        <div className="border border-[#E8E2D8] bg-[#FCFAF6] p-8 sm:p-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
            Reader Account · Demo
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35]">
            Create Account
          </h1>

          <div className="mt-4 flex items-start gap-2.5 bg-[#F8F5EF] px-3.5 py-2.5 text-xs text-[#77736C]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
            <span>
              Demo registration interface. Passwords are validated in memory and never stored in LocalStorage.
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-medium text-[#242424]">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
              />
              {errors.fullName && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-medium text-[#242424]">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs font-medium text-[#242424]">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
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

            <div>
              <label htmlFor="reg-confirm" className="block text-xs font-medium text-[#242424]">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-[#8C2D2D]">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 h-12 w-full bg-[#173C35] text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
            >
              Create Account (Demo)
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#77736C]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#173C35] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
