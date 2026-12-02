import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, Star } from 'lucide-react';
import type { GoogleReviewEntry } from '../data/googleReviews';

interface GoogleReviewsCarouselProps {
  reviews: GoogleReviewEntry[];
}

/** Matches the `gap-5` on the scroll track. */
const CARD_GAP = 20;

const arrowClass =
  'w-11 h-11 rounded-full border border-black/15 bg-white text-black flex items-center justify-center transition-colors hover:bg-black hover:text-white hover:border-black disabled:opacity-25 disabled:hover:bg-white disabled:hover:text-black disabled:hover:border-black/15 active:scale-95';

export const GoogleReviewsCarousel: React.FC<GoogleReviewsCarouselProps> = ({ reviews }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const syncArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: 'auto' });
    syncArrows();
    window.addEventListener('resize', syncArrows);
    return () => window.removeEventListener('resize', syncArrows);
  }, [reviews, syncArrows]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('article');
    const step = card ? card.offsetWidth + CARD_GAP : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  if (reviews.length === 0) return null;

  return (
    <div className="relative">
      {/* Navigation */}
      <div className="flex items-center justify-center sm:justify-end gap-2.5 mb-8 sm:mb-10">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          aria-label="Previous reviews"
          className={arrowClass}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          aria-label="Next reviews"
          className={arrowClass}
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        onScroll={syncArrows}
        role="group"
        aria-label="Google reviews carousel"
        tabIndex={0}
        className="flex items-stretch gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20 rounded-2xl"
      >
        {reviews.map((review) => {
          const isBranchRating = review.rating == null;
          const stars = Math.round(review.rating ?? review.branchRating);

          return (
            <article
              key={review.id}
              className="snap-start shrink-0 basis-[86%] sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.834rem)]"
            >
              <div className="h-full flex flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-neutral-200 hover:border-neutral-300 transition-colors duration-300 p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-6">
                    <div
                      className="flex items-center gap-1"
                      role="img"
                      aria-label={
                        isBranchRating
                          ? `${review.branchName} rated ${review.branchRating} out of 5 on Google`
                          : `${review.rating} out of 5 stars`
                      }
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < stars ? 'fill-black text-black' : 'fill-none text-neutral-300'}`}
                        />
                      ))}
                    </div>
                    <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-black/45 font-medium">
                      {isBranchRating ? 'Google listing rating' : 'Google review'}
                    </span>
                  </div>

                  <blockquote className="font-sans text-[15px] sm:text-base text-black/85 font-light leading-[1.75]">
                    <p>“{review.text}”</p>
                  </blockquote>
                </div>

                <div className="mt-8 pt-5 border-t border-neutral-200 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-sans text-sm font-semibold text-black leading-tight truncate">
                      {review.authorName}
                    </p>
                    <p className="font-sans mt-2 flex items-center gap-1.5 text-[11px] text-black/55">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{review.branchLabel}</span>
                      {review.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="whitespace-nowrap">{review.date}</span>
                        </>
                      )}
                    </p>
                  </div>
                  <a
                    href={review.googleListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${review.branchName} on Google`}
                    className="font-sans shrink-0 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] font-semibold text-black hover:text-black/45 transition-colors"
                  >
                    <span>View</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
