import React, { useEffect } from 'react';
import { X, MessageCircle, ShieldCheck } from 'lucide-react';
import { SlideDefinition } from '../utils/presentationLogic';

interface TeacherNotesDrawerProps {
  isOpen: boolean;
  slide: SlideDefinition;
  onClose: () => void;
}

export const TeacherNotesDrawer: React.FC<TeacherNotesDrawerProps> = ({
  isOpen,
  slide,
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
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-notes-title"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white p-6 shadow-2xl overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700 tabular-nums">
              Guide enseignant · Diapositive {slide.number} sur 7
            </p>
            <h2
              id="teacher-notes-title"
              className="mt-1 font-display text-xl font-bold text-slate-900"
            >
              {slide.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le guide enseignant"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <section>
            <h3 className="text-sm font-bold text-slate-900">Objectif pédagogique</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {slide.teacherNote.objective}
            </p>
          </section>

          <section className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>Posture bienveillante</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-950">
              {slide.teacherNote.posture}
            </p>
          </section>

          <section>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MessageCircle className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
              <span>Questions pour relancer la parole</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {slide.teacherNote.promptQuestions.map((question, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
                >
                  {question}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-auto border-t border-slate-200 pt-4 text-xs text-slate-500">
          Rappel : cette séance s’appuie sur des histoires fictives (Léo, Sam) pour protéger chaque élève.
        </div>
      </div>
    </div>
  );
};
