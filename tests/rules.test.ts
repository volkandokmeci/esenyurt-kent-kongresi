import test from 'node:test';
import assert from 'node:assert/strict';
import { allocate, decide, firstRound, atLeast, fmt } from '../src/lib/rules.ts';
import { NEIGHBORHOODS, TOTAL_POPULATION } from '../src/data/neighborhoods.ts';
import { CHAPTERS } from '../src/data/charter.ts';
import { BUDGETS } from '../src/data/budget.ts';
import { HOUSING } from '../src/data/housing.ts';

test('43 mahallenin kontenjanı Madde 17 ile yeniden hesaplanır', () => {
  assert.equal(NEIGHBORHOODS.length, 43);
  assert.equal(TOTAL_POPULATION, 1003905);
  assert.deepEqual(allocate(NEIGHBORHOODS.map((n) => n.population)), NEIGHBORHOODS.map((n) => n.delegates));
});
test('harita konumları çakışmaz', () => assert.equal(new Set(NEIGHBORHOODS.map((n) => n.hex.join())).size, 43));
test('78 madde, 26 bölüm eksiksiz', () => {
  assert.equal(CHAPTERS.length, 26);
  assert.deepEqual(CHAPTERS.flatMap((c) => c.articles.map((a) => a.no)), Array.from({ length: 78 }, (_, i) => i + 1));
});
test('belgedeki yeter sayı örnekleri', () => {
  assert.equal(decide('olagan', 1500, 751, 376).ok, true);
  assert.equal(decide('olagan', 1500, 750, 750).ok, false);
  assert.equal(decide('olagan', 1500, 800, 400).ok, false); // eşitlikte kabul edilmez
  assert.equal(decide('kurucu', 1500, 1000, 900).ok, true);
  assert.equal(decide('kurucu', 1500, 1000, 899).ok, false);
  assert.equal(atLeast(1427, 2, 3), 952);
});
test('Ek 6 başkanlık örnekleri', () => {
  assert.equal(firstRound(1500, 1020, { a: 460, b: 450, none: 90 }).result, 'ikinci');
  assert.equal(firstRound(1427, 980, { a: 480, b: 410, none: 70 }).need, 481);
  assert.equal(firstRound(1427, 980, { a: 480, b: 0, none: 480 }).result, 'ikinci');
  assert.equal(firstRound(1427, 951, { a: 951, b: 0, none: 0 }).result, 'katilim');
  assert.equal(firstRound(1427, 980, { a: 479, b: 0, none: 481 }).result, 'hicbiri');
});
test('bütçe toplamları belgedeki planlama sınırlarını verir', () => {
  assert.deepEqual(BUDGETS.map((b) => Math.round(b.items.reduce((s, i) => s + i.qty * i.unit, 0) * 1.1)), [572550, 1861200, 3711950]);
  assert.equal(fmt(1861200), '1.861.200');
});
test('konut dosyası 36 kayıt', () => assert.equal(HOUSING.length, 36));
