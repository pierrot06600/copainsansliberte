import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import {
  GOLDEN_RULES,
  SlideDefinition,
  evaluateJusticeChoice,
  getSpaceFeedback,
  isCharterComplete,
  toggleSelection
} from '../utils/presentationLogic';

interface SlideActivitiesProps {
  slide: SlideDefinition;
  checkedRules: string[];
  onToggleRule: (ruleId: string) => void;
  onNextSlide: () => void;
  onResetSession: () => void;
}

const FRIENDSHIP_PILLARS = [
  {
    id: 'partage',
    title: 'Le partage',
    description:
      'Prêter ses crayons, faire une place à un camarade dans un jeu ou s’entraider sans rien exiger en échange.'
  },
  {
    id: 'joie',
    title: 'La joie',
    description:
      'Rire ensemble et être heureux de se retrouver en classe ou en récréation, sans jamais se sentir obligé.'
  },
  {
    id: 'respect',
    title: 'Le respect',
    description:
      'Écouter ce que ressent l’autre et accepter que chacun ait ses propres goûts et ses propres envies.'
  }
] as const;

const SAM_EMOTIONS = [
  { id: 'etouffe', label: 'Étouffé' },
  { id: 'triste', label: 'Triste' },
  { id: 'coince', label: 'Coincé' },
  { id: 'fatigue', label: 'Fatigué' },
  { id: 'libre', label: 'Libre et content' }
] as const;

const FREEDOM_RIGHTS = [
  {
    id: 'non',
    title: 'Dire non gentiment',
    phrase: '« J’aime bien jouer avec toi, mais là j’ai besoin d’être un peu tranquille. »'
  },
  {
    id: 'place',
    title: 'Changer de place',
    phrase: '« Aujourd’hui, je m’installe à côté d’un autre camarade en informatique ou en étude. »'
  },
  {
    id: 'autres',
    title: 'Jouer avec d’autres',
    phrase: '« Je vais faire une partie de ballon avec le groupe, on se retrouve après ! »'
  }
] as const;

const THREATENED_EMOTIONS = [
  { id: 'peur', label: 'De la peur' },
  { id: 'injustice', label: 'De l’injustice' },
  { id: 'seul', label: 'Se sentir tout seul' },
  { id: 'colere', label: 'De la tristesse ou de la colère' }
] as const;

const TRUSTED_ADULTS = [
  {
    id: 'enseignant',
    title: 'La maîtresse ou le maître',
    role: 'En classe, elle ou il écoute les deux versions calmement et cherche toujours la vérité.'
  },
  {
    id: 'animateur',
    title: 'Les animateurs et ATSEM',
    role: 'En récréation, à la cantine ou en étude, ils sont là pour te protéger si quelqu’un te menace.'
  },
  {
    id: 'parents',
    title: 'Tes parents ou ta famille',
    role: 'À la maison, tu peux tout leur raconter sans crainte : ils t’aideront à trouver une solution.'
  }
] as const;

export const SlideActivities: React.FC<SlideActivitiesProps> = ({
  slide,
  checkedRules,
  onToggleRule,
  onNextSlide,
  onResetSession
}) => {
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [samSelectedEmotions, setSamSelectedEmotions] = useState<string[]>([]);
  const [spaceLevel, setSpaceLevel] = useState<number | null>(null);
  const [activeRight, setActiveRight] = useState<string | null>(null);
  const [justiceChoice, setJusticeChoice] = useState<'unfair' | 'fair' | null>(null);
  const [threatEmotions, setThreatEmotions] = useState<string[]>([]);
  const [activeAdult, setActiveAdult] = useState<string | null>(null);
  const [hintsOpenBySlide, setHintsOpenBySlide] = useState<Record<string, boolean>>({});

  const hintsOpen = Boolean(hintsOpenBySlide[slide.id]);
  const toggleHints = () => {
    setHintsOpenBySlide((prev) => ({ ...prev, [slide.id]: !prev[slide.id] }));
  };

  if (slide.id === 'title') {
    return (
      <div className="mt-6 flex flex-col justify-between gap-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">01</p>
            <p className="mt-1 font-display text-base font-bold text-slate-900">
              Partage et respect
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Comprendre ce qu’est une vraie amitié.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">02</p>
            <p className="mt-1 font-display text-base font-bold text-slate-900">
              Espace personnel
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Choisir librement ses jeux et ses camarades.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">03</p>
            <p className="mt-1 font-display text-base font-bold text-slate-900">
              Vérité sans chantage
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Savoir demander de l’aide à un adulte.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={onNextSlide}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Commencer la discussion</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="text-sm text-slate-500">
            7 diapositives · Situations fictives pour réfléchir ensemble
          </span>
        </div>
      </div>
    );
  }

  if (slide.id === 'intro') {
    const currentPillar = activePillar
      ? FRIENDSHIP_PILLARS.find((p) => p.id === activePillar) ?? null
      : null;

    return (
      <div className="mt-5 space-y-5">
        <div>
          <p className="text-sm font-semibold text-slate-800">
            Cliquez sur les trois trésors de la camaraderie{'\u00A0'}:
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5">
            {FRIENDSHIP_PILLARS.map((pillar) => {
              const selected = pillar.id === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    setActivePillar((prev) => (prev === pillar.id ? null : pillar.id))
                  }
                  aria-pressed={selected}
                  className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    selected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {pillar.title}
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            {currentPillar ? (
              <>
                <p className="font-display text-base font-bold text-slate-900">
                  {currentPillar.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {currentPillar.description}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-500">
                Cliquez sur un trésor ci-dessus pour découvrir son importance avec la classe.
              </p>
            )}
          </div>
        </div>

        <DiscussionBlock
          question={slide.classQuestion}
          hints={slide.discussionHints}
          isOpen={hintsOpen}
          onToggle={toggleHints}
        />
      </div>
    );
  }

  if (slide.id === 'situation1') {
    const spaceFeedback = spaceLevel !== null ? getSpaceFeedback(spaceLevel) : null;

    return (
      <div className="mt-4 space-y-4">
        {slide.storyQuote && (
          <blockquote className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-base font-medium leading-relaxed text-slate-900">
            {slide.storyQuote}
          </blockquote>
        )}

        {/* Interactive Emotion Picker */}
        <div>
          <p className="text-sm font-semibold text-slate-800">
            1. Comment se sent Sam selon vous{'\u202F'}?
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SAM_EMOTIONS.map((emotion) => {
              const active = samSelectedEmotions.includes(emotion.id);
              return (
                <button
                  key={emotion.id}
                  type="button"
                  onClick={() =>
                    setSamSelectedEmotions((prev) => toggleSelection(prev, emotion.id))
                  }
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {active && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  <span>{emotion.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Personal Space Gauge */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-900">
              2. Testons l’espace personnel entre Léo et Sam{'\u00A0'}:
            </p>
            {spaceFeedback && (
              <span
                className={`text-xs font-bold ${
                  spaceFeedback.tone === 'balanced'
                    ? 'text-emerald-700'
                    : spaceFeedback.tone === 'caution'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                }`}
              >
                {spaceFeedback.label}
              </span>
            )}
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              { level: 0, label: 'Toujours collés' },
              { level: 1, label: 'Un peu d’air' },
              { level: 2, label: 'Chacun est libre' }
            ].map((option) => (
              <button
                key={option.level}
                type="button"
                onClick={() => setSpaceLevel(option.level)}
                aria-pressed={spaceLevel === option.level}
                className={`min-h-[40px] rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 sm:text-sm ${
                  spaceLevel === option.level
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {spaceFeedback ? (
            <div className="mt-3 flex items-center gap-4 rounded-lg border border-slate-200/80 bg-white p-3">
              <svg
                viewBox="0 0 180 56"
                className="h-12 w-36 shrink-0"
                aria-hidden="true"
              >
                <circle
                  cx={spaceLevel === 0 ? 74 : spaceLevel === 1 ? 62 : 44}
                  cy="28"
                  r="22"
                  fill="#DBEAFE"
                  stroke="#2563EB"
                  strokeWidth="2"
                  strokeDasharray={spaceLevel === 0 ? '4 2' : 'none'}
                />
                <text
                  x={spaceLevel === 0 ? 74 : spaceLevel === 1 ? 62 : 44}
                  y="32"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  Léo
                </text>
                <circle
                  cx={spaceLevel === 0 ? 94 : spaceLevel === 1 ? 112 : 136}
                  cy="28"
                  r="22"
                  fill={spaceLevel === 2 ? '#D1FAE5' : '#FEF3C7'}
                  stroke={spaceLevel === 2 ? '#059669' : '#D97706'}
                  strokeWidth="2"
                />
                <text
                  x={spaceLevel === 0 ? 94 : spaceLevel === 1 ? 112 : 136}
                  y="32"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  Sam
                </text>
              </svg>
              <div className="text-xs leading-relaxed text-slate-700">
                <p className="font-semibold text-slate-900">{spaceFeedback.samFeeling}</p>
                <p className="mt-0.5 text-slate-600">{spaceFeedback.leoFeeling}</p>
              </div>
            </div>
          ) : (
            <p className="mt-3 rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs text-slate-500">
              Choisissez une situation ci-dessus pour observer l’espace entre Léo et Sam.
            </p>
          )}
        </div>

        <DiscussionBlock
          question={slide.classQuestion}
          hints={slide.discussionHints}
          isOpen={hintsOpen}
          onToggle={toggleHints}
        />
      </div>
    );
  }

  if (slide.id === 'message1') {
    const selectedRight = activeRight
      ? FREEDOM_RIGHTS.find((item) => item.id === activeRight) ?? null
      : null;

    return (
      <div className="mt-5 space-y-5">
        <div>
          <p className="text-sm font-semibold text-slate-800">
            Les 3 droits de chaque élève (cliquez pour lire un exemple){'\u00A0'}:
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {FREEDOM_RIGHTS.map((right) => {
              const selected = right.id === activeRight;
              return (
                <button
                  key={right.id}
                  type="button"
                  onClick={() =>
                    setActiveRight((prev) => (prev === right.id ? null : right.id))
                  }
                  aria-pressed={selected}
                  className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    selected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {right.title}
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            {selectedRight ? (
              <>
                <p className="text-xs font-semibold text-emerald-800">
                  Phrase gentille à essayer{'\u00A0'}:
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900">
                  {selectedRight.phrase}
                </p>
              </>
            ) : (
              <p className="text-sm text-emerald-900/80">
                Cliquez sur l’un des 3 droits ci-dessus pour afficher un exemple de phrase bienveillante.
              </p>
            )}
          </div>
        </div>

        <DiscussionBlock
          question={slide.classQuestion}
          hints={slide.discussionHints}
          isOpen={hintsOpen}
          onToggle={toggleHints}
        />
      </div>
    );
  }

  if (slide.id === 'situation2') {
    const evaluation = justiceChoice ? evaluateJusticeChoice(justiceChoice) : null;

    return (
      <div className="mt-4 space-y-4">
        {slide.storyQuote && (
          <blockquote className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-base font-medium leading-relaxed text-slate-900">
            {slide.storyQuote}
          </blockquote>
        )}

        <div>
          <p className="text-sm font-semibold text-slate-800">
            1. Est-ce que c’est juste{'\u202F'}?
          </p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setJusticeChoice('unfair')}
              aria-pressed={justiceChoice === 'unfair'}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                justiceChoice === 'unfair'
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {justiceChoice === 'unfair' && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>Non, c’est injuste (du chantage)</span>
            </button>
            <button
              type="button"
              onClick={() => setJusticeChoice('fair')}
              aria-pressed={justiceChoice === 'fair'}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                justiceChoice === 'fair'
                  ? 'border-amber-600 bg-amber-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {justiceChoice === 'fair' && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>Oui, c’est normal</span>
            </button>
          </div>

          {evaluation && (
            <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-sm font-bold text-slate-900">{evaluation.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {evaluation.explanation}
              </p>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            2. Que ressent celui qui est menacé{'\u202F'}?
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {THREATENED_EMOTIONS.map((item) => {
              const active = threatEmotions.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setThreatEmotions((prev) => toggleSelection(prev, item.id))
                  }
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {active && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <DiscussionBlock
          question={slide.classQuestion}
          hints={slide.discussionHints}
          isOpen={hintsOpen}
          onToggle={toggleHints}
        />
      </div>
    );
  }

  if (slide.id === 'message2') {
    const selectedAdult = activeAdult
      ? TRUSTED_ADULTS.find((item) => item.id === activeAdult) ?? null
      : null;

    return (
      <div className="mt-5 space-y-5">
        <div>
          <p className="text-sm font-semibold text-slate-800">
            À qui puis-je en parler tout de suite{'\u202F'}?
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {TRUSTED_ADULTS.map((adult) => {
              const selected = adult.id === activeAdult;
              return (
                <button
                  key={adult.id}
                  type="button"
                  onClick={() =>
                    setActiveAdult((prev) => (prev === adult.id ? null : adult.id))
                  }
                  aria-pressed={selected}
                  className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    selected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {adult.title}
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            {selectedAdult ? (
              <>
                <p className="font-display text-base font-bold text-slate-900">
                  {selectedAdult.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {selectedAdult.role}
                </p>
              </>
            ) : (
              <p className="text-sm text-sky-900/80">
                Cliquez sur un adulte ci-dessus pour voir comment il écoute et aide la classe.
              </p>
            )}
          </div>
        </div>

        <DiscussionBlock
          question={slide.classQuestion}
          hints={slide.discussionHints}
          isOpen={hintsOpen}
          onToggle={toggleHints}
        />
      </div>
    );
  }

  // Slide 7: Conclusion — Nos 3 règles d'or en CE2
  const allValidated = isCharterComplete(checkedRules);

  return (
    <div className="mt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-700">
          Lisez et validez chaque règle d’or ensemble{'\u00A0'}:
        </p>
        <span className="text-sm font-bold text-blue-700 tabular-nums">
          {checkedRules.length} / {GOLDEN_RULES.length} règles validées
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {GOLDEN_RULES.map((rule) => {
          const isChecked = checkedRules.includes(rule.id);
          return (
            <button
              key={rule.id}
              type="button"
              onClick={() => onToggleRule(rule.id)}
              aria-pressed={isChecked}
              className={`flex flex-col items-start justify-between rounded-2xl border p-5 text-left transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                isChecked
                  ? 'border-emerald-500 bg-emerald-50/70'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-3">
                <span className="font-display text-sm font-bold text-blue-700 tabular-nums">
                  Règle n°{rule.number}
                </span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-100 ${
                    isChecked
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                  {rule.number}. {rule.text}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {rule.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {allValidated ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-emerald-950">
                Bravo les CE2 ! Nos 3 règles d’or sont adoptées.
              </p>
              <p className="text-sm text-emerald-900">
                Chacun a le droit d’être respecté, libre de ses choix et écouté en toute confiance.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetSession}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Recommencer la séance</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Cliquez sur chacune des 3 cartes avec la classe pour valider notre engagement commun.
        </div>
      )}
    </div>
  );
};

interface DiscussionBlockProps {
  question?: string;
  hints?: string[];
  isOpen: boolean;
  onToggle: () => void;
}

const DiscussionBlock: React.FC<DiscussionBlockProps> = ({
  question,
  hints,
  isOpen,
  onToggle
}) => {
  if (!question) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold text-blue-700">Question pour la classe</p>
      <p className="mt-1 font-display text-base font-bold text-slate-900">{question}</p>

      {hints && hints.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <span>
              {isOpen
                ? 'Masquer les pistes de réflexion'
                : 'Afficher les pistes de réflexion'}
            </span>
            {isOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {isOpen && (
            <ul className="mt-2.5 space-y-1.5 border-t border-slate-200 pt-2.5 text-sm text-slate-700">
              {hints.map((hint, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
