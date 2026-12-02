// Element counts follow CHNOS order. Residue formulas exclude water.
const RESIDUES = {
  A: [3, 5, 1, 1, 0],
  C: [3, 5, 1, 1, 1],
  D: [4, 5, 1, 3, 0],
  E: [5, 7, 1, 3, 0],
  F: [9, 9, 1, 1, 0],
  G: [2, 3, 1, 1, 0],
  H: [6, 7, 3, 1, 0],
  I: [6, 11, 1, 1, 0],
  K: [6, 12, 2, 1, 0],
  L: [6, 11, 1, 1, 0],
  M: [5, 9, 1, 1, 1],
  N: [4, 6, 2, 2, 0],
  P: [5, 7, 1, 1, 0],
  Q: [5, 8, 2, 2, 0],
  R: [6, 12, 4, 1, 0],
  S: [3, 5, 1, 2, 0],
  T: [4, 7, 1, 2, 0],
  V: [5, 9, 1, 1, 0],
  W: [11, 10, 2, 1, 0],
  Y: [9, 9, 1, 2, 0],
};
const ELEMENTS = ['C', 'H', 'N', 'O', 'S'];
const AVERAGE_WEIGHTS = [12.0107, 1.00794, 14.0067, 15.9994, 32.065];
const MONOISOTOPIC_MASSES = [12, 1.0078250319, 14.0030740052, 15.9949146221, 31.97207069];

export const CALCULATOR_VERSION = '1.0.0';
export const CALCULATOR_REPOSITORY_URL = 'https://github.com/peptidetrade-net/peptide-molecular-weight-calculator';
export const CALCULATOR_RELEASE_URL = `${CALCULATOR_REPOSITORY_URL}/releases/tag/v${CALCULATOR_VERSION}`;

const PRINCIPAL_ISOTOPES = [12, 1, 14, 16, 32];

export const ATOMIC_MASS_TABLE = Object.freeze(ELEMENTS.map((element, i) => Object.freeze({
  element,
  isotope: PRINCIPAL_ISOTOPES[i],
  averageMolarMass: AVERAGE_WEIGHTS[i],
  monoisotopicMass: MONOISOTOPIC_MASSES[i],
})));

/**
 * Calculate the neutral formula, average molar mass (g/mol) and monoisotopic mass (Da).
 * @param {string} sequence Standard one-letter residue codes.
 * @param {{ acetylated?: boolean, amidated?: boolean }} [options] Terminal modifications.
 */
export function calculatePeptideMass(sequence, { acetylated = false, amidated = false } = {}) {
  if (typeof sequence !== 'string') throw new TypeError('Enter a sequence as text.');
  const compact = sequence.replace(/\s/g, '');
  if (!compact) throw new RangeError('Enter a sequence to calculate its mass.');
  if (/[^A-Za-z]/.test(compact)) {
    throw new RangeError('Use one-letter amino acid codes and spaces or line breaks.');
  }

  const residues = compact.toUpperCase();
  const unsupported = [...new Set([...residues].filter((code) => !Object.hasOwn(RESIDUES, code)))];
  if (unsupported.length) throw new RangeError(`Unsupported residue codes: ${unsupported.join(', ')}.`);

  const counts = [0, 2, 0, 1, 0]; // water for the free termini
  for (const code of residues) {
    RESIDUES[code].forEach((count, index) => { counts[index] += count; });
  }
  if (acetylated) {
    counts[0] += 2;
    counts[1] += 2;
    counts[3] += 1;
  }
  if (amidated) {
    counts[1] += 1;
    counts[2] += 1;
    counts[3] -= 1;
  }

  const formula = counts.map((count, index) => {
    if (count === 0) return '';
    return ELEMENTS[index] + (count === 1 ? '' : count);
  }).join('');
  const mass = (weights) => counts.reduce((sum, count, index) => sum + count * weights[index], 0);
  return {
    residueCount: residues.length,
    formula,
    averageMolarMass: mass(AVERAGE_WEIGHTS),
    monoisotopicMass: mass(MONOISOTOPIC_MASSES),
  };
}
