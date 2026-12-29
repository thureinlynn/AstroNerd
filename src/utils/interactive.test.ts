import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAPACITY_SPECS,
  computeScrollProgress,
  cycleIndex,
  estimateReadingMinutes,
  getQuickSearchSuggestions,
  splitGraphemes,
} from './interactive';

test('computeScrollProgress clamps between 0 and 1 safely', () => {
  assert.equal(computeScrollProgress(0, 2000, 900), 0);
  assert.equal(computeScrollProgress(550, 2000, 900), 0.5);
  assert.equal(computeScrollProgress(1500, 2000, 900), 1);
  assert.equal(computeScrollProgress(-100, 2000, 900), 0);
  assert.equal(computeScrollProgress(100, 900, 900), 0);
});

test('cycleIndex wraps positively and negatively', () => {
  assert.equal(cycleIndex(0, -1, 4), 3);
  assert.equal(cycleIndex(3, 1, 4), 0);
  assert.equal(cycleIndex(1, 2, 4), 3);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('getQuickSearchSuggestions returns localized items', () => {
  const en = getQuickSearchSuggestions('en');
  const my = getQuickSearchSuggestions('my');
  assert.ok(en.length >= 4);
  assert.ok(my.length >= 4);
  assert.equal(en[0].label, 'Services');
  assert.equal(my[0].label, 'ဝန်ဆောင်မှုများ');
});

test('CAPACITY_SPECS defines both 500gb and 1tb drives', () => {
  assert.equal(CAPACITY_SPECS['500gb'].percentFill, 50);
  assert.equal(CAPACITY_SPECS['1tb'].percentFill, 100);
});

test('estimateReadingMinutes returns at least 1 minute', () => {
  assert.equal(estimateReadingMinutes(['']), 1);
  assert.equal(estimateReadingMinutes(['word '.repeat(450)]), 3);
});

test('splitGraphemes preserves English characters and Myanmar combining syllables', () => {
  const en = splitGraphemes('Hi!', 'en');
  assert.deepEqual(en, ['H', 'i', '!']);

  const myText = 'နည်းပညာ';
  const my = splitGraphemes(myText, 'my');
  assert.ok(my.length > 0 && my.length < Array.from(myText).length);
  assert.equal(my.join(''), myText);
});
