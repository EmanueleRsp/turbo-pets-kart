// Cappelli e occhi nel Garage, che ha solo questo gioco.
import '../menu/loader.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { EYES, HATS, PRICES } from '../../shared/constants.js';
import { ARTICLES, articleOf, articleFor } from '../../shared/garage.js';
const { adoptLooks } = await import('../../client/game/own.js');

test('cappelli e occhi si vendono, ognuno al suo prezzo', () => {
  assert.deepEqual(['hat:crown', 'hat:torta', 'eyes:star'].map((id) => PRICES[articleOf(id).price]), [150, 400, 100]);
  assert.equal(articleFor('oca', 'hat', ''), null); assert.equal(articleFor('oca', 'eyes', 'dot'), null);
  assert.equal(HATS.length + EYES.length - 2, ARTICLES.filter((a) => a.kind === 'hat' || a.kind === 'eyes').length);
});

test('cappelli e occhi in uso prima del Garage restano di chi li portava', () => {
  const none = { owned: [], rarity: {}, looks: {} }, pick = (char, hat, eyes) => ({ char, body: 'moto', hat, eyes });
  const g = adoptLooks(none, [pick('oca', 'crown', 'star'), pick('gatto', 'crown', 'dot'), pick('oca', 'halo', 'dot'), pick('nessuno', 'wizard', 'dot'), pick('robot', '', 'dot'), null]);
  assert.deepEqual(g.owned, ['hat:crown', 'eyes:star', 'hat:halo']); assert.deepEqual(g.looks, { oca: { hat: 'crown', eyes: 'star' }, gatto: { hat: 'crown', eyes: 'dot' } });
  assert.deepEqual(adoptLooks(g, [{ char: 'oca', body: 'moto' }]), g); assert.deepEqual(adoptLooks(none, undefined), none);
});
