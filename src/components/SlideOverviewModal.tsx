import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SlideDefinition } from '../utils/presentationLogic';

interface SlideOverviewModalProps {
  isOpen: boolean;
  slides: SlideDefinition[];
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  slides,
  currentSlideIndex,
  onSelectSlide,
  onClose
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-modal-title"
    >
      <div className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="overview-modal-title"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Plan de la discussion (7 diapositives)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Choisissez une diapositive pour y accéder directement avec la classe.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le plan des diapositives"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slides.map((slide, index) => {
            const isCurrent = index === currentSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(index);
                  onClose();
                }}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isCurrent
                    ? 'border-blue-600 bg-blue-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                  <span className="tabular-nums">Diapositive {slide.number} / {slides.length}</span>
                  {isCurrent && <span className="text-blue-700">En cours</span>}
                </div>
                <span className="mt-2 font-display text-base font-bold text-slate-900 leading-snug">
                  {slide.title}
                </span>
                <span className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                  {slide.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
