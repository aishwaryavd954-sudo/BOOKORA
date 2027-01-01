import type { Book } from '../types';
import { CoverMotifArt } from './CoverMotifArt';

interface BookCoverProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
  showEdges?: boolean;
  className?: string;
}

export function BookCover({ book, size = 'md', showEdges = true, className = '' }: BookCoverProps) {
  const { bg, accent, text, motif, edition } = book.cover;

  const paddingClass = size === 'sm' ? 'p-2.5' : size === 'lg' ? 'p-7 sm:p-9' : 'p-4 sm:p-5';
  const titleSizeClass =
    size === 'sm'
      ? 'text-[10px] leading-tight'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl leading-[1.12]'
        : 'text-[15px] sm:text-[16px] leading-[1.16]';
  const authorSizeClass =
    size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-xs' : 'text-[10px]';
  const motifBoxClass =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-32 h-32 sm:w-40 sm:h-40' : 'w-20 h-20 sm:w-[92px] sm:h-[92px]';
  const edgeWidth = size === 'lg' ? 'w-[10px]' : size === 'md' ? 'w-[6px]' : 'w-[3px]';
  const showRibbon = book.format === 'Collector Edition' && size !== 'sm';

  return (
    <div className={`relative w-full ${className}`}>
      {/* Subtle right-side stacked paper pages for realistic hardcover thickness */}
      {showEdges && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-[4px] -right-[4px] bottom-[4px] ${edgeWidth} rounded-r-[2px] border-y border-r border-black/15 book-page-edges shadow-xs`}
        />
      )}

      {/* Optional woven gold silk ribbon peek for collector editions */}
      {showRibbon && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2.5 left-1/2 z-0 h-5 w-2.5 -translate-x-1/2 shadow-sm"
          style={{
            backgroundColor: '#C5A46D',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)',
          }}
        />
      )}

      <div
        className="relative z-10 aspect-[3/4] w-full overflow-hidden rounded-[3px] shadow-[0_14px_30px_-10px_rgba(23,60,53,0.38)] select-none book-linen"
        style={{ backgroundColor: bg, color: text }}
        role="img"
        aria-label={`${book.title} by ${book.author} book cover`}
      >
        {/* Spine crease lighting */}
        <div className="pointer-events-none absolute inset-0 book-spine-shadow" />

        {/* Subtle diagonal satin sheen */}
        <div className="pointer-events-none absolute inset-0 book-sheen opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Double-rule embossed gold frame */}
        <div className={`relative z-10 flex h-full w-full flex-col justify-between ${paddingClass}`}>
          <div
            className="relative flex h-full w-full flex-col items-center justify-between border px-3 py-3.5 text-center"
            style={{ borderColor: `${accent}80` }}
          >
            {/* Delicate inner hairline frame on md/lg covers */}
            {size !== 'sm' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] border"
                style={{ borderColor: `${accent}30` }}
              />
            )}

            {/* Corner diamond foil dots on md/lg */}
            {size !== 'sm' && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[2.5px] -left-[2.5px] h-1.5 w-1.5 rotate-45"
                  style={{ backgroundColor: accent }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[2.5px] -right-[2.5px] h-1.5 w-1.5 rotate-45"
                  style={{ backgroundColor: accent }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[2.5px] -left-[2.5px] h-1.5 w-1.5 rotate-45"
                  style={{ backgroundColor: accent }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[2.5px] -bottom-[2.5px] h-1.5 w-1.5 rotate-45"
                  style={{ backgroundColor: accent }}
                />
              </>
            )}

            {/* Edition top line */}
            {size !== 'sm' ? (
              <div className="relative z-10 w-full">
                <p
                  className="truncate text-[9px] font-medium tracking-[0.2em] uppercase opacity-90"
                  style={{ color: accent }}
                >
                  {edition || book.category}
                </p>
                <div
                  className="mx-auto mt-1.5 h-px w-8 opacity-65"
                  style={{ backgroundColor: accent }}
                />
              </div>
            ) : (
              <div className="h-1" />
            )}

            {/* Central artwork plate */}
            <div className={`relative z-10 my-auto flex items-center justify-center ${motifBoxClass}`}>
              <CoverMotifArt motif={motif} color={accent} />
            </div>

            {/* Title & Author plate */}
            <div className="relative z-10 w-full pt-1">
              <p
                className={`font-display font-semibold tracking-[-0.01em] line-clamp-2 ${titleSizeClass}`}
                style={{ color: text }}
              >
                {book.title}
              </p>
              <p
                className={`mt-1.5 font-sans font-medium tracking-[0.07em] truncate opacity-90 ${authorSizeClass}`}
                style={{ color: accent }}
              >
                {book.author}
              </p>
              {size === 'lg' && (
                <p
                  className="mt-4 text-[10px] tracking-[0.24em] uppercase opacity-65"
                  style={{ color: text }}
                >
                  BOOKORA Edition
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
