export type SlideKind = 'title' | 'intro' | 'situation1' | 'message1' | 'situation2' | 'message2' | 'conclusion';

export interface SlideDefinition {
  id: SlideKind;
  number: number;
  category: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
  storyQuote?: string;
  classQuestion?: string;
  discussionHints?: string[];
  teacherNote: {
    objective: string;
    posture: string;
    promptQuestions: string[];
  };
}

export const SLIDES: SlideDefinition[] = [
  {
    id: 'title',
    number: 1,
    category: 'Accueil',
    title: 'Ensemble en classe\u00A0: comment bien vivre avec les autres\u202F?',
    subtitle: 'Être un bon camarade, respecter la liberté de chacun et dire la vérité.',
    imageUrl: '/src/assets/images/slide_cover_classroom_1796964969620.jpg',
    imageAlt: 'Des élèves de CE2 souriants qui dessinent et jouent ensemble dans une classe lumineuse et sa cour ensoleillée.',
    teacherNote: {
      objective: 'Ouvrir un espace de parole bienveillant et positif avec toute la classe.',
      posture: 'Rappeler d’emblée qu’on parle de situations inventées pour réfléchir ensemble, sans jamais viser ni nommer un camarade.',
      promptQuestions: [
        'À votre avis, qu’est-ce qui rend notre classe agréable chaque matin\u202F?',
        'Comment sait-on que quelqu’un se sent bien avec nous\u202F?'
      ]
    }
  },
  {
    id: 'intro',
    number: 2,
    category: 'Introduction',
    title: 'L’amitié et la camaraderie, c’est quoi\u202F?',
    subtitle: 'Être amis ou camarades, c’est partager des moments joyeux tout en respectant ce que chacun aime et ressent.',
    imageUrl: '/src/assets/images/slide_friendship_sharing_1796964969796.jpg',
    imageAlt: 'Trois camarades de classe qui rient ensemble autour d’une table en partageant une boîte de crayons de couleur.',
    classQuestion: 'Et pour vous, qu’est-ce qui fait qu’on se sent bien avec un ami\u202F?',
    discussionHints: [
      'On partage des jeux, des rires ou du matériel sans obliger l’autre.',
      'Chacun est content d’être là\u00A0: personne ne se sent forcé.',
      'On écoute quand l’autre parle et on respecte ses envies.'
    ],
    teacherNote: {
      objective: 'Poser une base positive sur ce qu’est la camaraderie saine avant d’aborder les difficultés.',
      posture: 'Valoriser toutes les réponses des élèves (partager, aider, rigoler, écouter) et faire ressortir les trois piliers\u00A0: partage, joie et respect.',
      promptQuestions: [
        'Est-ce qu’on est obligé d’être toujours d’accord pour être amis\u202F?',
        'Quelle différence y a-t-il entre jouer ensemble avec joie et faire quelque chose par peur\u202F?'
      ]
    }
  },
  {
    id: 'situation1',
    number: 3,
    category: 'Mise en situation n°1 · L’espace personnel',
    title: 'La journée de Léo et Sam',
    subtitle: 'Observons une histoire qui pourrait arriver dans n’importe quelle école.',
    imageUrl: '/src/assets/images/slide_personal_space_leo_sam_1796964970950.jpg',
    imageAlt: 'Dans la cour de récréation, Léo tient le bras de Sam qui a l’air fatigué et regarde d’autres camarades jouer au ballon un peu plus loin.',
    storyQuote: '«\u00A0Léo veut toujours être à côté de Sam\u00A0: en récréation, en informatique, en étude... Sam n’a plus le droit de jouer avec d’autres.\u00A0»',
    classQuestion: 'Comment se sent Sam\u202F? A-t-on le droit de choisir avec qui on passe du temps\u202F?',
    discussionHints: [
      'Sam peut se sentir étouffé, coincé ou triste de ne pas pouvoir rejoindre les autres.',
      'Léo tient peut-être beaucoup à Sam, mais l’amitié ne doit pas empêcher l’autre de respirer.',
      'Oui\u202F! Chaque élève a le droit de choisir ses jeux et ses camarades à chaque moment.'
    ],
    teacherNote: {
      objective: 'Aider les élèves à reconnaître le besoin d’espace personnel sans diaboliser Léo ni Sam.',
      posture: 'Utiliser la jauge interactive d’espace pour montrer que Léo veut peut-être simplement un ami, mais qu’il prend trop de place.',
      promptQuestions: [
        'Pourquoi Léo fait-il cela à votre avis\u202F? Est-ce qu’il s’en rend toujours compte\u202F?',
        'Que pourrait dire Sam gentiment pour expliquer ce qu’il ressent\u202F?'
      ]
    }
  },
  {
    id: 'message1',
    number: 4,
    category: 'Message clé n°1',
    title: '«\u00A0Avoir des amis, ce n’est pas être prisonnier.\u00A0»',
    subtitle: 'Chacun a le droit de dire non, de changer de place ou de jouer avec d’autres camarades.',
    imageUrl: '/src/assets/images/slide_freedom_play_1796964971372.jpg',
    imageAlt: 'Dans la cour, deux amis se font un signe amical de la main tout en profitant d’activités différentes avec d’autres élèves.',
    classQuestion: 'Comment peut-on dire qu’on veut jouer avec d’autres sans blesser son ami\u202F?',
    discussionHints: [
      'Dire la vérité avec calme\u00A0: «\u00A0Je suis ton ami, mais aujourd’hui je veux jouer au ballon.\u00A0»',
      'Accepter que son ami dise non\u00A0: cela ne veut pas dire qu’il ne nous aime plus.',
      'Changer de voisin en étude ou en informatique permet de découvrir tout le monde.'
    ],
    teacherNote: {
      objective: 'Donner aux élèves des formulations concrètes et bienveillantes pour poser leurs limites et accepter celles des autres.',
      posture: 'Insister sur le fait que dire non avec politesse est un droit fondamental, pas une trahison.',
      promptQuestions: [
        'Si mon ami veut lire seul sur un banc, est-ce que cela veut dire qu’il est fâché contre moi\u202F?',
        'Comment réagir si un camarade me dit qu’il préfère jouer à un autre jeu\u202F?'
      ]
    }
  },
  {
    id: 'situation2',
    number: 5,
    category: 'Mise en situation n°2 · Le chantage et le mensonge',
    title: 'Une menace dans le couloir',
    subtitle: 'Imaginons maintenant une situation plus difficile à vivre.',
    imageUrl: '/src/assets/images/slide_blackmail_scene_1796964971736.jpg',
    imageAlt: 'Dans un couloir d’école devant des casiers, un élève pointe du doigt d’un air autoritaire pendant que son camarade recule, inquiet, en serrant son cahier.',
    storyQuote: '«\u00A0Si tu ne fais pas ce que je veux, je vais dire à la maîtresse que tu as fait une bêtise (même si c’est faux).\u00A0»',
    classQuestion: 'Est-ce que c’est juste\u202F? Que ressent celui qui est menacé\u202F?',
    discussionHints: [
      'Non, ce n’est pas juste\u00A0: c’est du chantage et un mensonge pour faire peur.',
      'L’élève menacé ressent de la peur, de l’injustice, parfois de la tristesse ou de la colère.',
      'Il peut croire qu’on ne le croira pas et se sentir tout seul avec son secret.'
    ],
    teacherNote: {
      objective: 'Nommer clairement le chantage et la menace par le mensonge, et valider les émotions de l’enfant qui les subit.',
      posture: 'Rester très attentif aux réactions de la classe\u00A0: certains enfants peuvent reconnaître ce sentiment d’impuissance. Rappeler que ce n’est jamais la faute de celui qui est menacé.',
      promptQuestions: [
        'Pourquoi est-ce si difficile de résister quand quelqu’un menace d’accuser à tort\u202F?',
        'Est-ce qu’un vrai ami essaie d’obtenir quelque chose en faisant peur\u202F?'
      ]
    }
  },
  {
    id: 'message2',
    number: 6,
    category: 'Message clé n°2',
    title: 'Le chantage et le mensonge font très mal',
    subtitle: 'Inventer des mensonges pour obliger quelqu’un à obéir, c’est du chantage, et ça fait très mal. Les adultes sont là pour écouter et chercher la vérité.',
    imageUrl: '/src/assets/images/slide_trusted_adult_1796964975318.jpg',
    imageAlt: 'Une enseignante attentive s’accroupit à la hauteur d’une élève devant la porte de la classe pour l’écouter avec douceur et bienveillance.',
    classQuestion: 'Pourquoi ne faut-il jamais garder une menace pour soi\u202F?',
    discussionHints: [
      'Quand on parle à un adulte, le secret qui fait peur s’arrête tout de suite.',
      'Les adultes ne punissent pas au hasard\u00A0: ils écoutent chacun et cherchent la vérité.',
      'Parler à un adulte, ce n’est pas «\u00A0rapporter\u00A0», c’est demander de l’aide pour être en sécurité.'
    ],
    teacherNote: {
      objective: 'Lever la peur de « rapporter » et rassurer les élèves sur la posture juste des adultes de l’école et de la famille.',
      posture: 'Distinguer clairement : rapporter pour embêter quelqu’un vs. prévenir un adulte parce qu’on a peur ou qu’on subit une injustice.',
      promptQuestions: [
        'À quels adultes peut-on parler à l’école et à la maison ?',
        'Que va faire la maîtresse ou le maître si quelqu’un vient lui raconter un mensonge ?'
      ]
    }
  },
  {
    id: 'conclusion',
    number: 7,
    category: 'Conclusion · Engagement collectif',
    title: 'Nos 3 règles d’or en CE2',
    subtitle: 'Ensemble, validons ces trois promesses pour que chacun se sente libre, respecté et en confiance dans notre classe.',
    teacherNote: {
      objective: 'Clôturer la séance sur un engagement positif, concret et mémorable pour toute la classe.',
      posture: 'Faire lire les 3 règles à voix haute par des volontaires et cliquer sur chaque règle avec la classe pour sceller la charte.',
      promptQuestions: [
        'Laquelle de ces 3 règles est la plus importante pour vous aujourd’hui ?',
        'Où pourrions-nous afficher nos 3 règles d’or dans la classe ?'
      ]
    }
  }
];

export interface GoldenRule {
  id: string;
  number: number;
  text: string;
  detail: string;
}

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: 'rule-1',
    number: 1,
    text: 'Je respecte les choix de mes camarades.',
    detail: 'Chacun peut choisir ses jeux, sa place et ses amis sans être retenu.'
  },
  {
    id: 'rule-2',
    number: 2,
    text: 'Je ne fais pas de chantage.',
    detail: 'Je n’invente jamais de mensonge et je n’utilise pas la peur pour décider à la place d’un autre.'
  },
  {
    id: 'rule-3',
    number: 3,
    text: 'Si j’ai un problème ou peur, j’en parle à un adulte.',
    detail: 'Maîtresse, maître, animateur ou parents : les adultes m’écoutent et cherchent la vérité.'
  }
];

export function clampSlideIndex(index: number, total: number = SLIDES.length): number {
  if (total <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(index)));
}

export function getNextSlideIndex(current: number, total: number = SLIDES.length): number {
  return clampSlideIndex(current + 1, total);
}

export function getPrevSlideIndex(current: number, total: number = SLIDES.length): number {
  return clampSlideIndex(current - 1, total);
}

export function getSlideProgressPercentage(currentIndex: number, total: number = SLIDES.length): number {
  if (total <= 1) return 100;
  const clamped = clampSlideIndex(currentIndex, total);
  return Math.round(((clamped + 1) / total) * 100);
}

export function parseInitialSlideFromQuery(search: string, total: number = SLIDES.length): number {
  const params = new URLSearchParams(search);
  const raw = params.get('slide') ?? params.get('diapo');
  if (!raw) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return clampSlideIndex(parsed - 1, total);
}

export function toggleSelection(selectedIds: string[], id: string): string[] {
  if (selectedIds.includes(id)) {
    return selectedIds.filter((item) => item !== id);
  }
  return [...selectedIds, id];
}

export function isCharterComplete(checkedRuleIds: string[], rules: GoldenRule[] = GOLDEN_RULES): boolean {
  if (rules.length === 0) return false;
  return rules.every((rule) => checkedRuleIds.includes(rule.id));
}

export interface SpaceFeedback {
  label: string;
  leoFeeling: string;
  samFeeling: string;
  tone: 'warning' | 'caution' | 'balanced';
}

export function getSpaceFeedback(level: number): SpaceFeedback {
  if (level <= 0) {
    return {
      label: 'Espace trop serré',
      leoFeeling: 'Léo veut garder Sam pour lui tout seul à chaque instant.',
      samFeeling: 'Sam se sent coincé et triste de ne pas pouvoir rejoindre d’autres camarades.',
      tone: 'warning'
    };
  }
  if (level === 1) {
    return {
      label: 'Un peu trop proche',
      leoFeeling: 'Léo commence à lâcher un peu, mais hésite encore.',
      samFeeling: 'Sam aimerait avoir le droit de choisir son jeu sans culpabiliser.',
      tone: 'caution'
    };
  }
  return {
    label: 'Juste bien : chacun respire !',
    leoFeeling: 'Léo sait qu’il reste l’ami de Sam, même s’ils ne sont pas collés toute la journée.',
    samFeeling: 'Sam se sent libre, joyeux et content de retrouver Léo plus tard.',
    tone: 'balanced'
  };
}

export interface JusticeFeedback {
  title: string;
  explanation: string;
  isFair: boolean;
}

export function evaluateJusticeChoice(choice: 'unfair' | 'fair'): JusticeFeedback {
  if (choice === 'unfair') {
    return {
      title: 'Non, ce n’est pas juste : c’est du chantage.',
      explanation: 'Menacer quelqu’un d’un mensonge pour le forcer à obéir enlève sa liberté et fait très mal.',
      isFair: false
    };
  }
  return {
    title: 'Attention : menacer avec un mensonge n’est jamais juste.',
    explanation: 'Même si quelqu’un veut absolument quelque chose, inventer une faute pour obliger un camarade est interdit et injuste.',
    isFair: false
  };
}

export type AppView = 'presentation' | 'worksheet' | 'teacher-guide';

export function parseInitialViewFromQuery(search: string): AppView {
  const params = new URLSearchParams(search);
  const raw = (params.get('view') ?? params.get('vue') ?? '').toLowerCase();
  if (raw === 'worksheet' || raw === 'fiche' || raw === 'eleve') {
    return 'worksheet';
  }
  if (raw === 'guide' || raw === 'teacher-guide' || raw === 'enseignant') {
    return 'teacher-guide';
  }
  return 'presentation';
}

export interface TeacherGuideSummary {
  level: string;
  duration: string;
  theme: string;
  generalObjective: string;
  goldenPostureRules: string[];
  slideTimings: Record<SlideKind, string>;
}

export const TEACHER_GUIDE_SUMMARY: TeacherGuideSummary = {
  level: 'CE2 (élèves de 8 à 9 ans) · Enseignement Moral et Civique (EMC)',
  duration: '35 à 45 minutes (discussion collective + trace écrite)',
  theme: 'Être un bon camarade\u00A0: respecter la liberté de chacun et dire la vérité',
  generalObjective:
    'Sensibiliser les élèves à l’importance de laisser de l’espace personnel aux autres et à la gravité du chantage ou du mensonge, dans un climat bienveillant, positif et sans jamais désigner un élève en particulier.',
  goldenPostureRules: [
    'Toujours parler à partir des personnages fictifs (Léo et Sam) pour protéger chaque enfant et éviter tout règlement de comptes en public.',
    'Si un élève cite le prénom d’un camarade, recadrer avec douceur\u00A0: «\u00A0Ici on parle de la règle pour toute la classe\u00A0; si tu as vécu quelque chose de difficile, tu pourras m’en parler en privé juste après.\u00A0»',
    'Valoriser la différence entre «\u00A0rapporter pour embêter\u00A0» et «\u00A0prévenir un adulte quand on a peur ou qu’on subit une injustice\u00A0».'
  ],
  slideTimings: {
    title: '3 min',
    intro: '5 min',
    situation1: '7 min',
    message1: '5 min',
    situation2: '7 min',
    message2: '5 min',
    conclusion: '5 min'
  }
};

export interface WorksheetWordOption {
  id: string;
  label: string;
  isFriendship: boolean;
}

export const WORKSHEET_FRIENDSHIP_WORDS: WorksheetWordOption[] = [
  { id: 'partage', label: 'Partage', isFriendship: true },
  { id: 'menace', label: 'Menace', isFriendship: false },
  { id: 'joie', label: 'Joie', isFriendship: true },
  { id: 'respect', label: 'Respect', isFriendship: true },
  { id: 'chantage', label: 'Chantage', isFriendship: false },
  { id: 'peur', label: 'Peur', isFriendship: false }
];

export const WORKSHEET_TRUSTED_ADULTS_EXAMPLES =
  'La maîtresse ou le maître, les animateurs, les ATSEM, mes parents.';

