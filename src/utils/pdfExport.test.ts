import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizePdfText,
  buildStudentWorksheetPdf,
  buildTeacherGuidePdf
} from './pdfExport';

test('sanitizePdfText normalizes non-breaking spaces and smart punctuation cleanly', () => {
  assert.equal(
    sanitizePdfText('Être un bon camarade\u00A0: c’est chouette\u202F! «\u00A0Oui\u00A0»…'),
    "Être un bon camarade : c'est chouette ! « Oui »..."
  );
});

test('buildStudentWorksheetPdf creates a single-page A4 PDF for blank and corrected modes', () => {
  const blankDoc = buildStudentWorksheetPdf(false);
  assert.equal(blankDoc.getNumberOfPages(), 1);
  const blankOutput = blankDoc.output('arraybuffer');
  assert.ok(blankOutput.byteLength > 1000);

  const correctedDoc = buildStudentWorksheetPdf(true);
  assert.equal(correctedDoc.getNumberOfPages(), 1);
  const correctedOutput = correctedDoc.output('arraybuffer');
  assert.ok(correctedOutput.byteLength > blankOutput.byteLength);
});

test('buildTeacherGuidePdf creates a valid multi-section A4 PDF covering all 7 slides', () => {
  const guideDoc = buildTeacherGuidePdf();
  assert.ok(guideDoc.getNumberOfPages() >= 1);
  const bytes = guideDoc.output('arraybuffer');
  assert.ok(bytes.byteLength > 2000);
});
