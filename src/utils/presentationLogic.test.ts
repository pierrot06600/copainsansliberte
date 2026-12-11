import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SLIDES,
  GOLDEN_RULES,
  TEACHER_GUIDE_SUMMARY,
  WORKSHEET_FRIENDSHIP_WORDS,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideProgressPercentage,
  parseInitialSlideFromQuery,
  parseInitialViewFromQuery,
  toggleSelection,
  isCharterComplete,
  getSpaceFeedback,
  evaluateJusticeChoice
} from './presentationLogic';

test('deck contains exactly the 7 requested French CE2 slides in order', () => {
  assert.equal(SLIDES.length, 7);
  assert.equal(SLIDES[0].title, 'Ensemble en classe\u00A0: comment bien vivre avec les autres\u202F?');
  assert.equal(SLIDES[3].title, '«\u00A0Avoir des amis, ce n’est pas être prisonnier.\u00A0»');
  assert.equal(SLIDES[6].title, 'Nos 3 règles d’or en CE2');
  assert.equal(GOLDEN_RULES.length, 3);
});

test('slide navigation clamps boundaries cleanly', () => {
  assert.equal(clampSlideIndex(-3), 0);
  assert.equal(clampSlideIndex(99), 6);
  assert.equal(getPrevSlideIndex(0), 0);
  assert.equal(getNextSlideIndex(6), 6);
  assert.equal(getNextSlideIndex(2), 3);
  assert.equal(getPrevSlideIndex(4), 3);
});

test('progress percentage and query param parsing return expected slide indices and views', () => {
  assert.equal(getSlideProgressPercentage(0), 14);
  assert.equal(getSlideProgressPercentage(6), 100);
  assert.equal(parseInitialSlideFromQuery('?slide=3'), 2);
  assert.equal(parseInitialSlideFromQuery('?diapo=7'), 6);
  assert.equal(parseInitialSlideFromQuery('?slide=invalid'), 0);
  assert.equal(parseInitialSlideFromQuery(''), 0);

  assert.equal(parseInitialViewFromQuery(''), 'presentation');
  assert.equal(parseInitialViewFromQuery('?view=fiche'), 'worksheet');
  assert.equal(parseInitialViewFromQuery('?view=worksheet'), 'worksheet');
  assert.equal(parseInitialViewFromQuery('?view=guide'), 'teacher-guide');
});

test('selection toggling and charter completion track class rules accurately', () => {
  let checked: string[] = [];
  checked = toggleSelection(checked, 'rule-1');
  assert.deepEqual(checked, ['rule-1']);
  assert.equal(isCharterComplete(checked), false);

  checked = toggleSelection(checked, 'rule-2');
  checked = toggleSelection(checked, 'rule-3');
  assert.equal(isCharterComplete(checked), true);

  checked = toggleSelection(checked, 'rule-2');
  assert.equal(isCharterComplete(checked), false);
});

test('personal space feedback and justice evaluation return appropriate pedagogical states', () => {
  assert.equal(getSpaceFeedback(0).tone, 'warning');
  assert.equal(getSpaceFeedback(1).tone, 'caution');
  assert.equal(getSpaceFeedback(2).tone, 'balanced');

  const unfair = evaluateJusticeChoice('unfair');
  assert.equal(unfair.isFair, false);
  assert.match(unfair.title, /chantage/i);
});

test('teacher guide covers all 7 slides and worksheet includes 3 positive friendship words', () => {
  for (const slide of SLIDES) {
    assert.ok(TEACHER_GUIDE_SUMMARY.slideTimings[slide.id], `Missing timing for ${slide.id}`);
  }
  const positiveWords = WORKSHEET_FRIENDSHIP_WORDS.filter((w) => w.isFriendship);
  assert.equal(positiveWords.length, 3);
});
