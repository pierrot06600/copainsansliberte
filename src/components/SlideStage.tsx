import React from 'react';
import { SlideDefinition, SLIDES } from '../utils/presentationLogic';
import { SlideIllustration } from './SlideIllustration';
import { SlideActivities } from './SlideActivities';

interface SlideStageProps {
  slide: SlideDefinition;
  checkedRules: string[];
  sessionVersion: number;
  onToggleRule: (ruleId: string) => void;
  onNextSlide: () => void;
  onResetSession: () => void;
}

export const SlideStage: React.FC<SlideStageProps> = ({
  slide,
  checkedRules,
  sessionVersion,
  onToggleRule,
  onNextSlide,
  onResetSession
}) => {
  const isConclusion = slide.id === 'conclusion';

  return (
    <section
      aria-label={`Diapositive ${slide.number} : ${slide.title}`}
      className="mx-auto w-full max-w-[1200px] rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10"
    >
      {isConclusion ? (
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="tabular-nums">
              Diapositive {slide.number} sur {SLIDES.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-700">{slide.category}</span>
          </div>

          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {slide.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {slide.subtitle}
          </p>

          <SlideActivities
            key={sessionVersion}
            slide={slide}
            checkedRules={checkedRules}
            onToggleRule={onToggleRule}
            onNextSlide={onNextSlide}
            onResetSession={onResetSession}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Storybook illustration */}
          <div className="lg:col-span-6 flex flex-col">
            <SlideIllustration
              src={slide.imageUrl}
              alt={slide.imageAlt}
              captionTitle={slide.title}
            />
          </div>

          {/* Right column: Pedagogical copy & participatory controls */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="tabular-nums">
                  Diapositive {slide.number} sur {SLIDES.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-700">{slide.category}</span>
              </div>

              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px] lg:leading-[1.15]">
                {slide.title}
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                {slide.subtitle}
              </p>

              <SlideActivities
                key={sessionVersion}
                slide={slide}
                checkedRules={checkedRules}
                onToggleRule={onToggleRule}
                onNextSlide={onNextSlide}
                onResetSession={onResetSession}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
