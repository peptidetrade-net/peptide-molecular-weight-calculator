import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatePeptideMass } from './index.mjs';

function assertMass(result, formula, averageMolarMass, monoisotopicMass) {
  assert.equal(result.formula, formula);
  assert.ok(Math.abs(result.averageMolarMass - averageMolarMass) < 1e-9);
  assert.ok(Math.abs(result.monoisotopicMass - monoisotopicMass) < 1e-9);
}

test('neutral average and monoisotopic masses have distinct values', () => {
  const result = calculatePeptideMass('AG');
  assert.equal(result.residueCount, 2);
  assertMass(result, 'C5H10N2O3', 146.14450, 146.0691421957);
  assertMass(calculatePeptideMass('CG'), 'C5H10N2O3S', 178.20950, 178.0412128857);
});

test('terminal modifications work separately and together', () => {
  assertMass(calculatePeptideMass('AG', { acetylated: true }), 'C7H12N2O4', 188.18118, 188.0797068816);
  assertMass(calculatePeptideMass('AG', { amidated: true }), 'C5H11N3O2', 145.15974, 145.0851266107);
  assertMass(calculatePeptideMass('AG', { acetylated: true, amidated: true }),
    'C7H13N3O3', 187.19642, 187.0956912966);
});

test('accepts lowercase and whitespace between residues', () => {
  assert.deepEqual(calculatePeptideMass(' a\t\ng '), calculatePeptideMass('AG'));
});

test('rejects empty, unsupported and ambiguous inputs', () => {
  assert.throws(() => calculatePeptideMass(1), TypeError);
  assert.throws(() => calculatePeptideMass(' \n'), /Enter a sequence/);
  assert.throws(() => calculatePeptideMass('AXX'), /Unsupported residue codes: X/);
  for (const input of ['A1G', 'A*G', 'A[+1]G', 'A-G', 'AßG', '＞AG']) {
    assert.throws(() => calculatePeptideMass(input), /Use one-letter amino acid codes/, input);
  }
});
