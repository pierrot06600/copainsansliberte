import React, { useState } from 'react';
import { ArrowLeft, Check, Download, Printer } from 'lucide-react';
import {
  GOLDEN_RULES,
  WORKSHEET_FRIENDSHIP_WORDS,
  WORKSHEET_TRUSTED_ADULTS_EXAMPLES
} from '../utils/presentationLogic';
import {
  downloadStudentWorksheetPdf,
  isEmbeddedInIframe
} from '../utils/pdfExport';

interface StudentWorksheetPageProps {
  onBackToPresentation: () => void;
}

export const StudentWorksheetPage: React.FC<StudentWorksheetPageProps> = ({
  onBackToPresentation
}) => {
  const [showCorrection, setShowCorrection] = useState(false);
  const [printNotice, setPrintNotice] = useState<string | null>(null);

  const handleDownloadPdf = () => {
    const filename = downloadStudentWorksheetPdf(showCorrection);
    setPrintNotice(
      `Fichier PDF (A4) téléchargé : ${filename}. Vous pouvez l’ouvrir et l’imprimer directement.`
    );
  };

  const handlePrint = () => {
    if (isEmbeddedInIframe()) {
      const filename = downloadStudentWorksheetPdf(showCorrection);
      setPrintNotice(
        `Dans l’aperçu intégré, le navigateur bloque l’impression directe : votre fichier prêt à imprimer (${filename}) vient d’être téléchargé.`
      );
      return;
    }
    setPrintNotice(null);
    window.print();
  };

  return (
    <div className="mx-auto w-full max-w-[900px] space-y-5">
      {/* Screen-only toolbar */}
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

            <div
              className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
              role="group"
              aria-label="Mode d’affichage de la fiche"
            >
              <button
                type="button"
                onClick={() => {
                  setShowCorrection(false);
                  setPrintNotice(null);
                }}
                aria-pressed={!showCorrection}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  !showCorrection
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Fiche élève vierge
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCorrection(true);
                  setPrintNotice(null);
                }}
                aria-pressed={showCorrection}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  showCorrection
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Corrigé enseignant
              </button>
            </div>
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

      {/* Printable A4 Student Sheet */}
      <article
        aria-label="Fiche élèves à imprimer CE2"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
      >
        {/* Pupil identification header */}
        <header className="border-b border-slate-300 pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4 text-sm text-slate-800">
            <p className="font-medium">
              Prénom{'\u00A0'}:{' '}
              <span className="inline-block w-48 border-b border-slate-400 align-bottom" />
            </p>
            <p className="font-medium">
              Date{'\u00A0'}:{' '}
              <span className="inline-block w-36 border-b border-slate-400 align-bottom" />
            </p>
            <p className="font-semibold text-slate-900">Classe de CE2 · Vivre ensemble</p>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-[26px]">
            Être un bon camarade{'\u00A0'}: respecter chacun et dire la vérité
          </h1>
        </header>

        <div className="mt-5 space-y-5">
          {/* Exercise 1 */}
          <section className="print-avoid-break rounded-xl border border-slate-200 p-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              1. Les trésors d’une belle amitié
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Entoure les <strong>3 mots</strong> qui montrent ce qu’est une vraie amitié.
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {WORKSHEET_FRIENDSHIP_WORDS.map((word) => {
                const highlighted = showCorrection && word.isFriendship;
                return (
                  <div
                    key={word.id}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                      highlighted
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-300 bg-white text-slate-800'
                    }`}
                  >
                    {highlighted && (
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    )}
                    <span>{word.label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Exercise 2 */}
          <section className="print-avoid-break rounded-xl border border-slate-200 p-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              2. L’histoire de Léo et Sam (l’espace personnel)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 italic">
              «{'\u00A0'}Léo veut toujours être à côté de Sam{'\u00A0'}: en récréation, en informatique, en étude... Sam n’a plus le droit de jouer avec d’autres.{'\u00A0'}»
            </p>

            <div className="mt-3 space-y-3 text-sm text-slate-800">
              <div>
                <p className="font-semibold">
                  a) Coche ce que Sam peut ressentir{'\u00A0'}:
                </p>
                <div className="mt-1.5 flex flex-wrap gap-5">
                  <CheckboxLine label="Libre et content" checked={false} />
                  <CheckboxLine label="Coincé et étouffé" checked={showCorrection} />
                  <CheckboxLine label="Triste" checked={showCorrection} />
                </div>
              </div>

              <div>
                <p className="font-semibold">
                  b) Complète la phrase importante{'\u00A0'}:
                </p>
                <p className="mt-1">
                  «{'\u00A0'}Avoir des amis, ce n’est pas être{' '}
                  <span className="inline-block min-w-[140px] border-b border-slate-400 px-2 text-center font-semibold text-blue-700">
                    {showCorrection ? 'prisonnier' : ''}
                  </span>
                  .{'\u00A0»'}
                </p>
              </div>

              <div>
                <p className="font-semibold">
                  c) Écris une phrase gentille que Sam peut dire pour choisir un autre jeu{'\u00A0'}:
                </p>
                <div className="mt-1.5 space-y-2">
                  <p className="min-h-[24px] border-b border-slate-300 text-sm font-medium text-blue-700">
                    {showCorrection
                      ? '« Je suis ton ami, mais aujourd’hui je veux aussi jouer avec d’autres camarades. »'
                      : ''}
                  </p>
                  <div className="h-5 border-b border-slate-300" />
                </div>
              </div>
            </div>
          </section>

          {/* Exercise 3 */}
          <section className="print-avoid-break rounded-xl border border-slate-200 p-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              3. Dire non au chantage et au mensonge
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 italic">
              «{'\u00A0'}Si tu ne fais pas ce que je veux, je vais dire à la maîtresse que tu as fait une bêtise (même si c’est faux).{'\u00A0'}»
            </p>

            <div className="mt-3 space-y-3 text-sm text-slate-800">
              <div>
                <p className="font-semibold">a) Est-ce que c’est juste{'\u202F'}?</p>
                <div className="mt-1.5 flex flex-wrap gap-6">
                  <CheckboxLine label="Oui, c’est normal" checked={false} />
                  <CheckboxLine label="Non, c’est du chantage" checked={showCorrection} />
                </div>
              </div>

              <div>
                <p className="font-semibold">
                  b) Que dois-tu faire si quelqu’un te menace avec un mensonge{'\u202F'}?
                </p>
                <div className="mt-1.5 flex flex-wrap gap-6">
                  <CheckboxLine label="Garder ce secret tout seul" checked={false} />
                  <CheckboxLine
                    label="En parler tout de suite à un adulte de confiance"
                    checked={showCorrection}
                  />
                </div>
              </div>

              <div>
                <p className="font-semibold">
                  c) Écris 2 adultes à qui tu peux parler à l’école ou à la maison{'\u00A0'}:
                </p>
                <p className="mt-1.5 min-h-[24px] border-b border-slate-300 text-sm font-medium text-blue-700">
                  {showCorrection ? WORKSHEET_TRUSTED_ADULTS_EXAMPLES : ''}
                </p>
              </div>
            </div>
          </section>

          {/* Exercise 4: Golden Rules Memo */}
          <section className="print-avoid-break rounded-xl border-2 border-slate-800 bg-slate-50/70 p-4 print:bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                4. Nos 3 règles d’or en CE2 (à relire et à garder dans le cahier)
              </h2>
            </div>

            <ol className="mt-2.5 space-y-1.5 text-sm text-slate-800">
              {GOLDEN_RULES.map((rule) => (
                <li key={rule.id} className="flex items-start gap-2">
                  <span className="font-bold text-slate-900 tabular-nums">
                    {rule.number}.
                  </span>
                  <span>
                    <strong>{rule.text}</strong>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300 pt-3 text-xs text-slate-700">
              <span>Je m’engage à respecter ces règles avec mes camarades.</span>
              <span className="font-medium">
                Ma signature{'\u00A0'}:{' '}
                <span className="inline-block w-40 border-b border-slate-400 align-bottom" />
              </span>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};

interface CheckboxLineProps {
  label: string;
  checked: boolean;
}

const CheckboxLine: React.FC<CheckboxLineProps> = ({ label, checked }) => (
  <span className="inline-flex items-center gap-2">
    <span
      aria-hidden="true"
      className={`inline-flex h-4 w-4 items-center justify-center rounded-xs border ${
        checked
          ? 'border-blue-700 bg-blue-600 text-white'
          : 'border-slate-500 bg-white text-transparent'
      }`}
    >
      <Check className="h-3 w-3" />
    </span>
    <span className={checked ? 'font-semibold text-blue-800' : ''}>{label}</span>
  </span>
);
