import type { Book } from '../types';
import { CoverMotifArt } from './CoverMotifArt';

interface BookCoverProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BookCover({ book, size = 'md', className = '' }: BookCoverProps) {
  const { bg, accent, text, motif, edition } = book.cover;

  const paddingClass = size === 'sm' ? 'p-3' : size === 'lg' ? 'p-7 sm:p-9' : 'p-5';
  const titleSizeClass =
    size === 'sm'
      ? 'text-[11px] leading-tight'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl leading-[1.12]'
        : 'text-[15px] sm:text-base leading-[1.18]';
  const authorSizeClass =
    size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-xs' : 'text-[10px]';
  const motifBoxClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-32 h-32 sm:w-40 sm:h-40' : 'w-20 h-20 sm:w-24 sm:h-24';

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-[3px] shadow-[0_10px_28px_-10px_rgba(23,60,53,0.32)] select-none book-linen ${className}`}
      style={{ backgroundColor: bg, color: text }}
      role="img"
      aria-label={`${book.title} by ${book.author} book cover`}
    >
      {/* Realistic hardcover spine crease & ambient lighting */}
      <div className="pointer-events-none absolute inset-0 book-spine-shadow" />

      {/* Outer embossed hairline frame */}
      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between ${paddingClass}`}
      >
        <div
          className="flex h-full w-full flex-col items-center justify-between border px-3 py-4 text-center"
          style={{ borderColor: `${accent}66` }}
        >
          {/* Edition top line */}
          {size !== 'sm' ? (
            <div className="w-full">
              <p
                className="truncate text-[9px] font-medium tracking-[0.18em] uppercase opacity-85"
                style={{ color: accent }}
              >
                {edition || book.category}
              </p>
              <div
                className="mx-auto mt-1.5 h-px w-8 opacity-60"
                style={{ backgroundColor: accent }}
              />
            </div>
          ) : (
            <div className="h-1" />
          )}

          {/* Central editorial artwork */}
          <div className={`my-auto flex items-center justify-center ${motifBoxClass}`}>
            <CoverMotifArt motif={motif} color={accent} />
          </div>

          {/* Title & Author plate */}
          <div className="w-full pt-1">
            <p
              className={`font-display font-semibold tracking-[-0.01em] line-clamp-2 ${titleSizeClass}`}
              style={{ color: text }}
            >
              {book.title}
            </p>
            <p
              className={`mt-1.5 font-sans font-medium tracking-[0.06em] truncate opacity-85 ${authorSizeClass}`}
              style={{ color: accent }}
            >
              {book.author}
            </p>
            {size === 'lg' && (
              <p
                className="mt-4 text-[10px] tracking-[0.22em] uppercase opacity-60"
                style={{ color: text }}
              >
                BOOKORA Edition
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
