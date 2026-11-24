import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNotice, renderNotice } from './notice.mjs';

test('accepts plain text, Unicode and the documented boundary', () => {
  assert.equal(parseNotice({ message: 'Olá, mundo 👋' }), 'Olá, mundo 👋');
  assert.equal(parseNotice({ message: 'x'.repeat(500) }).length, 500);
});

test('rejects invalid API response shapes without coercion', () => {
  for (const input of [null, [], 'notice', {}, { message: 42 }, { message: {} }, { message: 'x'.repeat(501) }]) {
    assert.throws(() => parseNotice(input), TypeError);
  }
});

test('unrecognized configuration is not part of the returned contract', () => {
  assert.equal(parseNotice({ message: 'Hello', html: true, admin: true }), 'Hello');
});

test('renderer preserves the previous notice on contract failure', () => {
  const target = { textContent: 'Previous notice' };
  assert.throws(() => renderNotice(target, { message: null }), TypeError);
  assert.equal(target.textContent, 'Previous notice');
});

// These are contract tests, not a browser DOM or application security audit.
// Use index.html to verify that markup is displayed literally in the browser.
