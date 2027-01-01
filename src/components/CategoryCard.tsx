import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CategoryInfo } from '../types';
import { CoverMotifArt } from './CoverMotifArt';

interface CategoryCardProps {
  category: CategoryInfo;
  count: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.name)}`}
      className="group flex flex-col overflow-hidden border border-[#E8E2D8] bg-[#FCFAF6] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C5A46D]"
    >
      {category.image ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F5EF]">
          <img
            src={category.image}
            alt={`${category.name} curated collection`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>
      ) : (
        <div
          className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden book-linen"
          style={{ backgroundColor: category.color }}
        >
          <div className="absolute inset-3 border" style={{ borderColor: `${category.accent}45` }} />
          <div className="h-20 w-20 transition-transform duration-300 ease-out group-hover:scale-105">
            <CoverMotifArt motif={category.motif} color={category.accent} />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-snug text-[#242424] group-hover:text-[#173C35]">
            {category.name}
          </h3>
          <ArrowUpRight
            className="mt-0.5 h-4 w-4 shrink-0 text-[#77736C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#173C35]"
            strokeWidth={1.6}
          />
        </div>
        <p className="mt-1.5 text-xs text-[#77736C] tabular-nums">
          {count} {count === 1 ? 'title' : 'titles'}
        </p>
      </div>
    </Link>
  );
}
