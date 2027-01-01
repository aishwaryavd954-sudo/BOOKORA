import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EDITORIAL_IMAGES } from '../data/assets';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Newsletter } from '../components/Newsletter';

const PILLARS = [
  {
    index: '01',
    title: 'Thoughtful Curation',
    description:
      'Rather than overwhelming readers with endless algorithms, every edition on our shelves is selected for enduring craft, originality, and readability.',
  },
  {
    index: '02',
    title: 'Careful Packaging',
    description:
      'Every book leaves our studio wrapped in archival kraft tissue and recyclable rigid mailers so corners stay crisp from shelf to doorstep.',
  },
  {
    index: '03',
    title: 'Reader-First Experience',
    description:
      'Honest pricing in Indian Rupees, transparent stock availability, and uncluttered navigation designed to feel like stepping into a quiet bookshop.',
  },
  {
    index: '04',
    title: 'Independent Voices',
    description:
      'We champion debut Indian novelists, independent literary presses, and translated works alongside beloved international classics.',
  },
];

export function About() {
  useDocumentTitle('About Us');

  return (
    <main>
      {/* Editorial Intro */}
      <section className="border-b border-[#E8E2D8] bg-[#F8F5EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.16em] text-[#77736C] uppercase">
                About BOOKORA
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#173C35] sm:text-5xl">
                A Quiet Digital Sanctuary for Readers
              </h1>
              <p className="mt-6 text-[16px] leading-relaxed text-[#242424]/85">
                At BOOKORA, we believe every book opens a new world. Our mission is to connect readers with meaningful stories, powerful ideas, and unforgettable experiences through a carefully curated collection of books.
              </p>
              <div className="mt-8">
                <Link
                  to="/shop"
                  className="inline-flex h-12 items-center gap-2 bg-[#173C35] px-7 text-sm font-medium text-[#F8F5EF] hover:bg-[#102B26]"
                >
                  <span>Browse the Catalogue</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#E8E2D8]">
                <img
                  src={EDITORIAL_IMAGES.aboutAtelier}
                  alt="BOOKORA editorial bookshop display table with neat rows of linen-bound books"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story, Mission & Vision */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="border-t border-[#173C35] pt-6">
              <h2 className="font-display text-2xl font-semibold text-[#173C35]">
                Our Story
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
                Born out of a shared love for independent neighbourhood bookshops, BOOKORA brings the calm pleasure of slow browsing to the web. We started with a simple catalogue of literary fiction, essays, and design books, growing steadily through word of mouth from curious readers.
              </p>
            </div>
            <div className="border-t border-[#C5A46D] pt-6">
              <h2 className="font-display text-2xl font-semibold text-[#173C35]">
                Our Mission
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
                To make discovering remarkable books effortless, inspiring, and personal—pairing thoughtful editorial curation with transparent pricing and dependable nationwide delivery.
              </p>
            </div>
            <div className="border-t border-[#173C35] pt-6">
              <h2 className="font-display text-2xl font-semibold text-[#173C35]">
                Our Vision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
                To cultivate a lasting reading community where print craftsmanship, independent publishing, and intellectual curiosity thrive across every shelf and screen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose BOOKORA */}
      <section className="border-t border-[#E8E2D8] bg-[#FCFAF6] py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#77736C] uppercase">
              Why Choose BOOKORA
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#242424] sm:text-4xl">
              Built with Care for Every Chapter
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="border-b border-[#E8E2D8] pb-8">
                <p className="font-display text-xl font-semibold text-[#C5A46D] tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#173C35]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#77736C]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
