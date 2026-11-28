import test from 'node:test';
import assert from 'node:assert/strict';
import { DOSSIER_PROFILE, TRAINING_ENTRIES } from '../data/dossierData';
import {
  filterTrainingEntries,
  formatDossierExportText,
  getNextGalleryIndex,
  verifyDossierRecord,
} from './dossierHelpers';

test('getNextGalleryIndex wraps smoothly in both directions', () => {
  assert.equal(getNextGalleryIndex(0, 'next', 5), 1);
  assert.equal(getNextGalleryIndex(4, 'next', 5), 0);
  assert.equal(getNextGalleryIndex(0, 'prev', 5), 4);
  assert.equal(getNextGalleryIndex(2, 'prev', 5), 1);
  assert.equal(getNextGalleryIndex(0, 'next', 0), 0);
});

test('filterTrainingEntries returns all or category-matched records', () => {
  const all = filterTrainingEntries(TRAINING_ENTRIES, 'All');
  assert.equal(all.length, TRAINING_ENTRIES.length);

  const logistics = filterTrainingEntries(TRAINING_ENTRIES, 'Logistics');
  assert.equal(logistics.length, 1);
  assert.match(logistics[0].facility, /Bahad 6/);
});

test('verifyDossierRecord validates Sgt. Lior Yair profile checks', () => {
  const result = verifyDossierRecord(DOSSIER_PROFILE);
  assert.equal(result.valid, true);
  assert.equal(result.serviceNumber, '7468012');
  assert.equal(result.referenceId, 'PSB-2026-11-0453');
  assert.equal(result.overallRisk, 'LOW');
  assert.equal(result.checks.length, 4);
  assert.ok(result.checks.every((check) => check.passed));
});

test('formatDossierExportText includes essential dossier fields', () => {
  const text = formatDossierExportText(DOSSIER_PROFILE);
  assert.match(text, /Lior Yair/);
  assert.match(text, /7468012/);
  assert.match(text, /PSB-2026-11-0453/);
  assert.match(text, /12th Battalion "Barak", Golani Brigade/);
  assert.match(text, /\+972 553181897/);
});
