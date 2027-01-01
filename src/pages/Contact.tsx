import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  useDocumentTitle('Contact Us');
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof ContactForm, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-xl border-b border-[#E8E2D8] pb-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
            Reader Support
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#173C35] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#77736C]">
            Questions about a title, bulk gifting, or reading recommendations? Write to our editorial desk below.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#173C35]/20 bg-[#F8F5EF] p-8">
                <div className="flex items-start gap-3 text-[#173C35]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <h2 className="font-display text-2xl font-semibold">
                      Validation complete (Demo Form)
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                      Your message passed frontend validation. Because this static site is not yet connected to a live email server or backend API, no external email was transmitted.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 h-10 bg-[#173C35] px-5 text-xs font-medium text-[#F8F5EF] hover:bg-[#102B26]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#242424]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#242424]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#242424]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Book inquiry, gifting, or feedback"
                    className="mt-1.5 h-11 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#242424]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="mt-1.5 w-full border border-[#E8E2D8] bg-[#FCFAF6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#173C35] focus:outline-none"
                  />
                  {errors.message && <p className="mt-1 text-xs text-[#8C2D2D]">{errors.message}</p>}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#77736C]">
                    Static preview mode — connect a backend email service for live delivery.
                  </p>
                  <button
                    type="submit"
                    className="h-12 shrink-0 bg-[#173C35] px-8 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#102B26]"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact details */}
          <aside className="space-y-6 border border-[#E8E2D8] bg-[#F8F5EF] p-7 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[#173C35]">
              BOOKORA Studio
            </h2>

            <ul className="space-y-5 text-sm text-[#242424]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
                <div>
                  <p className="font-medium">Reading Room &amp; Dispatch</p>
                  <p className="mt-0.5 text-[#77736C]">
                    14 Indiranagar 12th Main, Bengaluru, Karnataka 560038, India
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="mt-0.5 text-[#77736C]">hello@bookora.example</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="mt-0.5 text-[#77736C] tabular-nums">+91 80 4120 8840</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
                <div>
                  <p className="font-medium">Hours</p>
                  <p className="mt-0.5 text-[#77736C]">Monday – Saturday, 10:00 AM – 7:00 PM IST</p>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
