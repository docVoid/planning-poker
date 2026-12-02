import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dictionaries } from '../lib/i18n';
import { getEmail, parseInline } from '../lib/legal';

const { en, de } = dictionaries;

test('both languages have the same legal sections in the same order', () => {
  for (const kind of ['imprint', 'privacy'] as const) {
    assert.deepEqual(
      de.legal[kind].sections.map((s) => s.id),
      en.legal[kind].sections.map((s) => s.id),
    );
  }
});

test('section ids are unique anchors', () => {
  for (const lang of [en, de]) {
    const ids = lang.legal.privacy.sections.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length);
  }
});

test('the imprint names the operator and a way to get in touch', () => {
  for (const lang of [en, de]) {
    const text = JSON.stringify(lang.legal.imprint);
    assert.match(text, /Jannik Pongratz/);
    assert.match(text, /Grafensteinerweg 7/);
    assert.ok(text.includes(getEmail()));
  }
});

test('inline links are split from plain text', () => {
  assert.deepEqual(parseInline('See [docs](https://example.com/a) now'), [
    { text: 'See ' },
    { text: 'docs', href: 'https://example.com/a' },
    { text: ' now' },
  ]);
  assert.deepEqual(parseInline('plain'), [{ text: 'plain' }]);
});
