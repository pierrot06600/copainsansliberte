import React from 'react';
import { BookOpen } from 'lucide-react';
import { AppView } from '../utils/presentationLogic';

interface TopBarProps {
  currentView: AppView;
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onSelectView: (view: AppView) => void;
}

const SECTION_LINKS = [
  { label: 'Introduction', slideIndex: 1, range: [1, 1] },
  { label: 'Espace personnel', slideIndex: 2, range: [2, 3] },
  { label: 'Chantage et vérité', slideIndex: 4, range: [4, 5] },
  { label: 'Règles d’or', slideIndex: 6, range: [6, 6] }
] as const;

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  currentSlideIndex,
  onSelectSlide,
  onSelectView
}) => {
  return (
    <header className="print:hidden w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectView('presentation');
            onSelectSlide(0);
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 rounded-md px-1 py-1 text-left transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Ensemble en CE2
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6">
          {SECTION_LINKS.map((item) => {
            const isActive =
              currentView === 'presentation' &&
              currentSlideIndex >= item.range[0] &&
              currentSlideIndex <= item.range[1];
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onSelectView('presentation');
                  onSelectSlide(item.slideIndex);
                }}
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

          <button
            type="button"
            onClick={() => onSelectView('worksheet')}
            aria-current={currentView === 'worksheet' ? 'page' : undefined}
            className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
              currentView === 'worksheet'
                ? 'text-blue-700 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Fiche élèves
            {currentView === 'worksheet' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-blue-600"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectView('teacher-guide')}
            aria-current={currentView === 'teacher-guide' ? 'page' : undefined}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              currentView === 'teacher-guide'
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Guide enseignant</span>
          </button>
        </div>
      </div>
    </header>
  );
};
