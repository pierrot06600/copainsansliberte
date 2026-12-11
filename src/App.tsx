import { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, FileText, LayoutGrid } from 'lucide-react';
import {
  AppView,
  SLIDES,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideProgressPercentage,
  parseInitialSlideFromQuery,
  parseInitialViewFromQuery,
  toggleSelection
} from './utils/presentationLogic';
import { TopBar } from './components/TopBar';
import { SlideStage } from './components/SlideStage';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { StudentWorksheetPage } from './components/StudentWorksheetPage';
import { TeacherGuidePage } from './components/TeacherGuidePage';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(() =>
    parseInitialViewFromQuery(typeof window !== 'undefined' ? window.location.search : '')
  );
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() =>
    parseInitialSlideFromQuery(typeof window !== 'undefined' ? window.location.search : '')
  );
  const [checkedRules, setCheckedRules] = useState<string[]>([]);
  const [sessionVersion, setSessionVersion] = useState(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);

  const currentSlide = SLIDES[currentSlideIndex];
  const progressPct = getSlideProgressPercentage(currentSlideIndex);
  const isFirst = currentSlideIndex === 0;
  const isLast = currentSlideIndex === SLIDES.length - 1;

  const goNext = useCallback(() => {
    setCurrentSlideIndex((prev) => getNextSlideIndex(prev));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlideIndex((prev) => getPrevSlideIndex(prev));
  }, []);

  const handleToggleRule = useCallback((ruleId: string) => {
    setCheckedRules((prev) => toggleSelection(prev, ruleId));
  }, []);

  const handleResetSession = useCallback(() => {
    setCheckedRules([]);
    setSessionVersion((v) => v + 1);
    setCurrentSlideIndex(0);
    setCurrentView('presentation');
  }, []);

  const handleJumpToSlideFromGuide = useCallback((index: number) => {
    setCurrentSlideIndex(index);
    setCurrentView('presentation');
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (currentView !== 'presentation' || isOverviewOpen) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, goNext, goPrev, isOverviewOpen]);

  return (
    <div
      className="flex min-h-screen flex-col bg-[#F7F9FC] text-slate-900 print:bg-white"
      data-current-view={currentView}
      data-current-slide={currentSlide.number}
    >
      <TopBar
        currentView={currentView}
        currentSlideIndex={currentSlideIndex}
        onSelectSlide={setCurrentSlideIndex}
        onSelectView={setCurrentView}
      />

      <main className="flex flex-1 flex-col justify-center px-4 py-6 sm:px-8 lg:py-8 print:p-0">
        {currentView === 'worksheet' && (
          <StudentWorksheetPage
            onBackToPresentation={() => setCurrentView('presentation')}
          />
        )}

        {currentView === 'teacher-guide' && (
          <TeacherGuidePage
            onBackToPresentation={() => setCurrentView('presentation')}
            onJumpToSlide={handleJumpToSlideFromGuide}
            onOpenWorksheet={() => setCurrentView('worksheet')}
          />
        )}

        {currentView === 'presentation' && (
          <>
            <SlideStage
              slide={currentSlide}
              checkedRules={checkedRules}
              sessionVersion={sessionVersion}
              onToggleRule={handleToggleRule}
              onNextSlide={goNext}
              onResetSession={handleResetSession}
            />

            {/* Presentation Navigation Toolbar */}
            <nav
              aria-label="Navigation entre les diapositives"
              className="mx-auto mt-5 flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:px-6"
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={isFirst}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOverviewOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <LayoutGrid className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Plan</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentView('worksheet')}
                  className="inline-flex md:hidden min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Fiche</span>
                </button>
              </div>

              {/* Slide step buttons (1..7) */}
              <div className="hidden items-center gap-1.5 sm:flex" role="group" aria-label="Choisir une diapositive">
                {SLIDES.map((s, idx) => {
                  const active = idx === currentSlideIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrentSlideIndex(idx)}
                      aria-label={`Aller à la diapositive ${s.number} : ${s.title}`}
                      aria-current={active ? 'page' : undefined}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {s.number}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden text-right md:block">
                  <p className="text-xs font-semibold text-slate-700 tabular-nums">
                    {currentSlide.number} / {SLIDES.length}
                  </p>
                  <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-blue-600 transition-transform duration-200 origin-left"
                      style={{ transform: `scaleX(${progressPct / 100})` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={isLast}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <span>Suivant</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </>
        )}
      </main>

      <SlideOverviewModal
        isOpen={isOverviewOpen}
        slides={SLIDES}
        currentSlideIndex={currentSlideIndex}
        onSelectSlide={(idx) => {
          setCurrentSlideIndex(idx);
          setCurrentView('presentation');
        }}
        onClose={() => setIsOverviewOpen(false)}
      />
    </div>
  );
}
