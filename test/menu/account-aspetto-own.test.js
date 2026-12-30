import './loader.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { createSave } = await import('../../client/game/save.js');
const { lookFor } = await import('../../shared/garage.js');

const memory = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, String(v)), removeItem: (k) => void m.delete(k) }; };

test('cappelli e occhi già in uso passano nel salvataggio nuovo e restano di chi li portava', () => {
  const pick = (char, hat, eyes) => ({ char, body: 'moto', hat, eyes });
  const old = { v: 1, driving: 2, profile: { picks: [pick('gatto', 'crown', 'star'), pick('robot', 'crown', 'dot'), pick('anatra', 'inventato', 'boh'), { char: 'coniglio', body: 'bolla' }] }, records: { 'prato:150': { total: { ticks: 4000, ...pick('gatto', 'crown', 'star') } } } };
  const s = createSave(memory({ 'turbo-pets-kart:v1': JSON.stringify(old) }));
  assert.deepEqual(s.profile.picks.map(({ char }) => { const l = lookFor(s.active, char); return [l.hat, l.eyes]; }), [['crown', 'star'], ['crown', 'dot'], ['', 'dot'], ['', 'dot']]);
  assert.deepEqual([s.riderAt(0).hat, s.riderAt(0).eyes, s.riderAt(2).hat], ['crown', 'star', ''], 'un ospite corre senza vestito');
  assert.deepEqual(s.active.garage.owned, ['hat:crown', 'eyes:star']);
  assert.deepEqual([s.books[2]['prato:150'].total.hat, s.books[2]['prato:150'].total.eyes], ['crown', 'star']);
  assert.deepEqual(createSave(memory()).active.garage.owned, []); const bea = s.account(s.create({ name: 'Bea' })); assert.deepEqual([bea.garage.owned, bea.garage.looks], [[], {}]);
});
