import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Download,
  FileText,
  MessageCircle,
  Play,
  Printer,
  ShieldCheck
} from 'lucide-react';
import { SLIDES, TEACHER_GUIDE_SUMMARY } from '../utils/presentationLogic';
import {
  downloadTeacherGuidePdf,
  isEmbeddedInIframe
} from '../utils/pdfExport';

interface TeacherGuidePageProps {
  onBackToPresentation: () => void;
  onJumpToSlide: (slideIndex: number) => void;
  onOpenWorksheet: () => void;
}

export const TeacherGuidePage: React.FC<TeacherGuidePageProps> = ({
  onBackToPresentation,
  onJumpToSlide,
  onOpenWorksheet
}) => {
  const [printNotice, setPrintNotice] = useState<string | null>(null);

  const handleDownloadPdf = () => {
    const filename = downloadTeacherGuidePdf();
    setPrintNotice(
      `Guide enseignant téléchargé au format PDF (A4) : ${filename}.`
    );
  };

  const handlePrint = () => {
    if (isEmbeddedInIframe()) {
      const filename = downloadTeacherGuidePdf();
      setPrintNotice(
        `Dans l’aperçu intégré, le navigateur bloque l’impression directe : le guide prêt à imprimer (${filename}) vient d’être téléchargé.`
      );
      return;
    }
    setPrintNotice(null);
    window.print();
  };

  return (
    <div className="mx-auto w-full max-w-[1160px] space-y-5">
      {/* Screen-only action bar */}
      <div className="print:hidden space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToPresentation}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Retour au diaporama</span>
            </button>

            <button
              type="button"
              onClick={onOpenWorksheet}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <FileText className="h-4 w-4 text-slate-600" aria-hidden="true" />
              <span>Voir la fiche élèves</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Imprimer</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Télécharger PDF (A4)</span>
            </button>
          </div>
        </div>

        {printNotice && (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900"
          >
            {printNotice}
          </p>
        )}
      </div>

      {/* Complete One-Page Teacher Guide */}
      <article
        aria-label="Guide enseignant complet sur une page"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
      >
        <header className="border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="text-blue-700">Guide enseignant complet</span>
            <span aria-hidden="true">·</span>
            <span>{TEACHER_GUIDE_SUMMARY.level}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {TEACHER_GUIDE_SUMMARY.duration}
            </span>
          </div>

          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {TEACHER_GUIDE_SUMMARY.theme}
          </h1>
          <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-slate-700 sm:text-base">
            {TEACHER_GUIDE_SUMMARY.generalObjective}
          </p>

          {/* Posture rules */}
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-950">
              <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>Repères pour animer la discussion en toute bienveillance</span>
            </div>
            <ul className="mt-2.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {TEACHER_GUIDE_SUMMARY.goldenPostureRules.map((rule, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-emerald-200/80 bg-white/90 p-3 text-xs leading-relaxed text-slate-700"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* All 7 slides on one page */}
        <section className="mt-7" aria-labelledby="guide-slides-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="guide-slides-heading"
              className="font-display text-xl font-bold text-slate-900"
            >
              Déroulé détaillé des 7 diapositives
            </h2>
            <span className="text-xs font-medium text-slate-500">
              Vue complète de la séance · 7 étapes
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {SLIDES.map((slide, index) => {
              const timing = TEACHER_GUIDE_SUMMARY.slideTimings[slide.id];
              return (
                <div
                  key={slide.id}
                  className="print-avoid-break p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className="text-blue-700 tabular-nums">
                          Diapositive {slide.number} / {SLIDES.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{slide.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{timing}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                        {slide.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToSlide(index)}
                      className="print:hidden inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Afficher la diapo {slide.number}</span>
                    </button>
                  </div>

                  {/* Projected text / quote */}
                  <div className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
                    <p>
                      <strong className="text-slate-900">Message affiché{'\u00A0'}:</strong>{' '}
                      {slide.subtitle}
                    </p>
                    {slide.storyQuote && (
                      <p className="mt-1 text-slate-800 italic">{slide.storyQuote}</p>
                    )}
                    {slide.classQuestion && (
                      <p className="mt-1 font-semibold text-blue-800">
                        Question classe{'\u00A0'}: {slide.classQuestion}
                      </p>
                    )}
                  </div>

                  {/* Pedagogical details grid */}
                  <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <p className="text-xs font-bold text-slate-900">Objectif</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {slide.teacherNote.objective}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Posture de l’adulte
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {slide.teacherNote.posture}
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-1 text-xs font-bold text-slate-900">
                        <MessageCircle className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        <span>Relances & pistes</span>
                      </p>
                      <ul className="mt-1 space-y-1 text-xs leading-relaxed text-slate-700">
                        {slide.teacherNote.promptQuestions.map((q, qIdx) => (
                          <li key={qIdx}>• {q}</li>
                        ))}
                        {slide.discussionHints?.map((hint, hIdx) => (
                          <li key={`h-${hIdx}`} className="text-slate-600">
                            → {hint}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <span>
            Prolongement conseillé{'\u00A0'}: distribuer la fiche élèves en fin de séance et afficher les 3 règles d’or en classe.
          </span>
          <span className="print:hidden">
            Document imprimable au format A4 via «{'\u00A0'}Imprimer le guide complet{'\u00A0'}».
          </span>
        </footer>
      </article>
    </div>
  );
};
