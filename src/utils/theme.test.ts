import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextThemePreference, parseThemePreference, resolveTheme } from './theme';

test('parseThemePreference defaults missing or invalid values to system', () => {
  assert.equal(parseThemePreference(null), 'system');
  assert.equal(parseThemePreference(undefined), 'system');
  assert.equal(parseThemePreference(''), 'system');
  assert.equal(parseThemePreference('auto'), 'system');
  assert.equal(parseThemePreference('light'), 'light');
  assert.equal(parseThemePreference('dark'), 'dark');
  assert.equal(parseThemePreference('system'), 'system');
});

test('resolveTheme respects explicit light/dark choices and tracks system preference', () => {
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('system', false), 'light');
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('light', false), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
  assert.equal(resolveTheme('dark', true), 'dark');
});

test('getNextThemePreference cycles system -> light -> dark -> system', () => {
  assert.equal(getNextThemePreference('system'), 'light');
  assert.equal(getNextThemePreference('light'), 'dark');
  assert.equal(getNextThemePreference('dark'), 'system');
});
