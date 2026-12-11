import { jsPDF } from 'jspdf';
import {
  GOLDEN_RULES,
  SLIDES,
  TEACHER_GUIDE_SUMMARY,
  WORKSHEET_FRIENDSHIP_WORDS,
  WORKSHEET_TRUSTED_ADULTS_EXAMPLES
} from './presentationLogic';

export function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u00A0\u202F]/g, ' ')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u2192/g, '->')
    .replace(/\u2022/g, '-')
    .replace(/\u0153/g, 'oe')
    .replace(/\u0152/g, 'OE');
}

export function isEmbeddedInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function buildStudentWorksheetPdf(showCorrection: boolean): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 15;

  // Pupil header line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text('Prénom : _______________________', margin, y);
  doc.text('Date : _______________', margin + 74, y);
  doc.setFont('helvetica', 'bold');
  doc.text('Classe de CE2 · Vivre ensemble', pageWidth - margin, y, { align: 'right' });

  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(15, 23, 42);
  doc.text(
    sanitizePdfText('Être un bon camarade : respecter chacun et dire la vérité'),
    margin,
    y
  );

  y += 3;
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);

  // Exercise 1
  y += 6;
  const ex1Top = y;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, ex1Top, contentWidth, 42, 2.5, 2.5, 'S');

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizePdfText("1. Les trésors d'une belle amitié"), margin + 4, y);

  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(
    sanitizePdfText("Entoure les 3 mots qui montrent ce qu'est une vraie amitié."),
    margin + 4,
    y
  );

  y += 4;
  const colGap = 4;
  const boxWidth = (contentWidth - 8 - colGap * 2) / 3;
  WORKSHEET_FRIENDSHIP_WORDS.forEach((word, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const bx = margin + 4 + col * (boxWidth + colGap);
    const by = y + row * 11;
    const highlighted = showCorrection && word.isFriendship;

    if (highlighted) {
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
      doc.roundedRect(bx, by, boxWidth, 8.5, 2, 2, 'FD');
      doc.setTextColor(6, 95, 70);
      doc.setFont('helvetica', 'bold');
    } else {
      doc.setDrawColor(148, 163, 184);
      doc.roundedRect(bx, by, boxWidth, 8.5, 2, 2, 'S');
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
    }
    doc.setFontSize(10);
    doc.text(sanitizePdfText(word.label), bx + boxWidth / 2, by + 5.7, {
      align: 'center'
    });
    if (highlighted) {
      doc.setDrawColor(5, 150, 105);
      doc.setLineWidth(0.5);
      doc.line(bx + 3.2, by + 4.4, bx + 4.2, by + 5.6);
      doc.line(bx + 4.2, by + 5.6, bx + 6.4, by + 3.0);
      doc.setLineWidth(0.2);
    }
  });

  // Exercise 2
  y = ex1Top + 46;
  const ex2Top = y;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, ex2Top, contentWidth, 64, 2.5, 2.5, 'S');

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizePdfText("2. L'histoire de Léo et Sam (l'espace personnel)"), margin + 4, y);

  y += 5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  const story1Lines = doc.splitTextToSize(
    sanitizePdfText(
      '« Léo veut toujours être à côté de Sam : en récréation, en informatique, en étude... Sam n\'a plus le droit de jouer avec d\'autres. »'
    ),
    contentWidth - 8
  );
  doc.text(story1Lines, margin + 4, y);
  y += story1Lines.length * 4 + 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text('a) Coche ce que Sam peut ressentir :', margin + 4, y);

  y += 5.5;
  drawPdfCheckbox(doc, margin + 4, y, 'Libre et content', false);
  drawPdfCheckbox(doc, margin + 56, y, 'Coincé et étouffé', showCorrection);
  drawPdfCheckbox(doc, margin + 114, y, 'Triste', showCorrection);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('b) Complète la phrase importante :', margin + 4, y);

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.text(sanitizePdfText("« Avoir des amis, ce n'est pas être "), margin + 4, y);
  doc.setDrawColor(100, 116, 139);
  doc.line(margin + 64, y + 0.8, margin + 106, y + 0.8);
  if (showCorrection) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(29, 78, 216);
    doc.text('prisonnier', margin + 85, y, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
  }
  doc.text('. »', margin + 107, y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.text(
    sanitizePdfText("c) Écris une phrase gentille que Sam peut dire pour choisir un autre jeu :"),
    margin + 4,
    y
  );

  y += 6.5;
  doc.setDrawColor(148, 163, 184);
  doc.line(margin + 4, y, pageWidth - margin - 4, y);
  if (showCorrection) {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(29, 78, 216);
    doc.text(
      sanitizePdfText(
        "« Je suis ton ami, mais aujourd'hui je veux aussi jouer avec d'autres camarades. »"
      ),
      margin + 4,
      y - 1.2
    );
  }
  y += 7;
  doc.line(margin + 4, y, pageWidth - margin - 4, y);

  // Exercise 3
  y = ex2Top + 68;
  const ex3Top = y;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, ex3Top, contentWidth, 58, 2.5, 2.5, 'S');

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Dire non au chantage et au mensonge', margin + 4, y);

  y += 5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  const story2Lines = doc.splitTextToSize(
    sanitizePdfText(
      '« Si tu ne fais pas ce que je veux, je vais dire à la maîtresse que tu as fait une bêtise (même si c\'est faux). »'
    ),
    contentWidth - 8
  );
  doc.text(story2Lines, margin + 4, y);
  y += story2Lines.length * 4 + 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text("a) Est-ce que c'est juste ?", margin + 4, y);
  y += 5.5;
  drawPdfCheckbox(doc, margin + 4, y, "Oui, c'est normal", false);
  drawPdfCheckbox(doc, margin + 56, y, "Non, c'est du chantage", showCorrection);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text("b) Que dois-tu faire si quelqu'un te menace avec un mensonge ?", margin + 4, y);
  y += 5.5;
  drawPdfCheckbox(doc, margin + 4, y, 'Garder ce secret tout seul', false);
  drawPdfCheckbox(
    doc,
    margin + 64,
    y,
    'En parler tout de suite à un adulte de confiance',
    showCorrection
  );

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(
    sanitizePdfText("c) Écris 2 adultes à qui tu peux parler à l'école ou à la maison :"),
    margin + 4,
    y
  );
  y += 6.5;
  doc.setDrawColor(148, 163, 184);
  doc.line(margin + 4, y, pageWidth - margin - 4, y);
  if (showCorrection) {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(29, 78, 216);
    doc.text(sanitizePdfText(WORKSHEET_TRUSTED_ADULTS_EXAMPLES), margin + 4, y - 1.2);
  }

  // Exercise 4: Golden rules memo
  y = ex3Top + 62;
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y, contentWidth, 42, 2.5, 2.5, 'S');

  y += 6.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(
    sanitizePdfText("4. Nos 3 règles d'or en CE2 (à relire et à garder dans le cahier)"),
    margin + 4,
    y
  );

  y += 6.5;
  doc.setFontSize(10);
  GOLDEN_RULES.forEach((rule) => {
    doc.setFont('helvetica', 'bold');
    doc.text(sanitizePdfText(`${rule.number}. ${rule.text}`), margin + 5, y);
    y += 6;
  });

  y += 2;
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.line(margin + 4, y, pageWidth - margin - 4, y);

  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText("Je m'engage à respecter ces règles avec mes camarades."), margin + 4, y);
  doc.text('Ma signature : _____________________', pageWidth - margin - 4, y, {
    align: 'right'
  });

  return doc;
}

function drawPdfCheckbox(
  doc: jsPDF,
  x: number,
  baselineY: number,
  label: string,
  checked: boolean
): void {
  const boxSize = 3.6;
  const boxY = baselineY - 3.1;
  if (checked) {
    doc.setFillColor(37, 99, 235);
    doc.setDrawColor(29, 78, 216);
    doc.rect(x, boxY, boxSize, boxSize, 'FD');
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.45);
    doc.line(x + 0.7, boxY + 1.9, x + 1.5, boxY + 2.8);
    doc.line(x + 1.5, boxY + 2.8, x + 2.9, boxY + 0.9);
    doc.setLineWidth(0.2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 64, 175);
  } else {
    doc.setDrawColor(100, 116, 139);
    doc.rect(x, boxY, boxSize, boxSize, 'S');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
  }
  doc.text(sanitizePdfText(label), x + 5.5, baselineY);
}

export function buildTeacherGuidePdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 14) {
      doc.addPage();
      y = 16;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(29, 78, 216);
  doc.text(
    sanitizePdfText(`Guide enseignant complet · ${TEACHER_GUIDE_SUMMARY.level} · ${TEACHER_GUIDE_SUMMARY.duration}`),
    margin,
    y
  );

  y += 7;
  doc.setFontSize(15);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(
    sanitizePdfText(TEACHER_GUIDE_SUMMARY.theme),
    contentWidth
  );
  doc.text(titleLines, margin, y);
  y += titleLines.length * 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const objLines = doc.splitTextToSize(
    sanitizePdfText(TEACHER_GUIDE_SUMMARY.generalObjective),
    contentWidth
  );
  doc.text(objLines, margin, y);
  y += objLines.length * 4.5 + 3;

  // Posture box
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  const postureWrapped = TEACHER_GUIDE_SUMMARY.goldenPostureRules.map((r) =>
    doc.splitTextToSize(sanitizePdfText(`- ${r}`), contentWidth - 8)
  );
  const postureLinesCount = postureWrapped.reduce((sum, lines) => sum + lines.length, 0);
  const postureBoxHeight = 9 + postureLinesCount * 4.2 + 3;
  doc.roundedRect(margin, y, contentWidth, postureBoxHeight, 2, 2, 'FD');

  y += 5.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(6, 78, 59);
  doc.text('Repères pour animer la discussion en toute bienveillance :', margin + 4, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(30, 41, 59);
  postureWrapped.forEach((lines) => {
    doc.text(lines, margin + 4, y);
    y += lines.length * 4.2;
  });

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Déroulé détaillé des 7 diapositives', margin, y);
  y += 5;

  SLIDES.forEach((slide) => {
    const timing = TEACHER_GUIDE_SUMMARY.slideTimings[slide.id];
    const msgLines = doc.splitTextToSize(
      sanitizePdfText(`Message : ${slide.subtitle}`),
      contentWidth - 6
    );
    const quoteLines = slide.storyQuote
      ? doc.splitTextToSize(sanitizePdfText(slide.storyQuote), contentWidth - 6)
      : [];
    const objSlideLines = doc.splitTextToSize(
      sanitizePdfText(`Objectif : ${slide.teacherNote.objective}`),
      contentWidth - 6
    );
    const posSlideLines = doc.splitTextToSize(
      sanitizePdfText(`Posture : ${slide.teacherNote.posture}`),
      contentWidth - 6
    );
    const questionLines = slide.teacherNote.promptQuestions.flatMap((q) =>
      doc.splitTextToSize(sanitizePdfText(`- Question : ${q}`), contentWidth - 6)
    );
    const hintLines = (slide.discussionHints ?? []).flatMap((h) =>
      doc.splitTextToSize(sanitizePdfText(`  -> Piste : ${h}`), contentWidth - 6)
    );

    const blockHeight =
      12 +
      msgLines.length * 4 +
      quoteLines.length * 4 +
      objSlideLines.length * 4 +
      posSlideLines.length * 4 +
      questionLines.length * 3.8 +
      hintLines.length * 3.8 +
      6;

    ensureSpace(blockHeight);

    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 2, 2, 'S');

    let innerY = y + 5.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(29, 78, 216);
    doc.text(
      sanitizePdfText(`Diapositive ${slide.number}/7 · ${slide.category} · ${timing}`),
      margin + 3,
      innerY
    );

    innerY += 4.8;
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(slide.title), margin + 3, innerY);

    innerY += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(51, 65, 85);
    doc.text(msgLines, margin + 3, innerY);
    innerY += msgLines.length * 4;

    if (quoteLines.length > 0) {
      doc.setFont('helvetica', 'italic');
      doc.text(quoteLines, margin + 3, innerY);
      innerY += quoteLines.length * 4;
      doc.setFont('helvetica', 'normal');
    }

    doc.text(objSlideLines, margin + 3, innerY);
    innerY += objSlideLines.length * 4;

    doc.text(posSlideLines, margin + 3, innerY);
    innerY += posSlideLines.length * 4;

    doc.setFontSize(8.4);
    doc.text(questionLines, margin + 3, innerY);
    innerY += questionLines.length * 3.8;

    if (hintLines.length > 0) {
      doc.setTextColor(71, 85, 105);
      doc.text(hintLines, margin + 3, innerY);
    }

    y += blockHeight + 3.5;
  });

  return doc;
}

export function downloadStudentWorksheetPdf(showCorrection: boolean): string {
  const filename = showCorrection
    ? 'fiche-eleves-ce2-corrige.pdf'
    : 'fiche-eleves-ce2.pdf';
  const doc = buildStudentWorksheetPdf(showCorrection);
  doc.save(filename);
  return filename;
}

export function downloadTeacherGuidePdf(): string {
  const filename = 'guide-enseignant-ce2.pdf';
  const doc = buildTeacherGuidePdf();
  doc.save(filename);
  return filename;
}
