import React from 'react';
import { BookOpen } from 'lucide-react';

interface TopBarProps {
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onOpenTeacherNotes: () => void;
}

const SECTION_LINKS = [
  { label: 'Introduction', slideIndex: 1, range: [1, 1] },
  { label: 'Espace personnel', slideIndex: 2, range: [2, 3] },
  { label: 'Chantage et vérité', slideIndex: 4, range: [4, 5] },
  { label: 'Règles d’or', slideIndex: 6, range: [6, 6] }
] as const;

export const TopBar: React.FC<TopBarProps> = ({
  currentSlideIndex,
  onSelectSlide,
  onOpenTeacherNotes
}) => {
  return (
    <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectSlide(0)}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 rounded-md px-1 py-1 text-left transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Ensemble en CE2
        </button>

        {/* Zone 2: 4 concise single-line section links */}
        <nav aria-label="Chapitres de la séance" className="hidden md:flex items-center gap-7">
          {SECTION_LINKS.map((item) => {
            const isActive =
              currentSlideIndex >= item.range[0] && currentSlideIndex <= item.range[1];
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectSlide(item.slideIndex)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-blue-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenTeacherNotes}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Guide enseignant</span>
          </button>
        </div>
      </div>
    </header>
  );
};
