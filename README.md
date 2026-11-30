# Peptide Molecular Weight Calculator

**Published by PeptideTrade.** The official website is [peptidetrade.net](https://peptidetrade.net/).

This dependency-free JavaScript calculator takes a standard one-letter amino acid sequence and returns its neutral molecular formula, average molar mass in g/mol, and monoisotopic mass in Da. [Use the calculator on the official website](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)

## Usage

Import the module from Node.js or another JavaScript environment that supports ES modules.

```js
import { calculatePeptideMass } from './index.mjs';

const result = calculatePeptideMass('AG');
console.log(result.formula);                      // C5H10N2O3
console.log(result.residueCount);                 // 2
console.log(result.averageMolarMass.toFixed(2));   // 146.14 g/mol
console.log(result.monoisotopicMass.toFixed(4));    // 146.0691 Da
```

Use the 20 standard one-letter amino acid codes. Lowercase letters and whitespace are accepted. Empty input and unsupported characters throw an error. Both termini are free by default. The optional `acetylated` and `amidated` flags enable N-terminal acetylation and C-terminal amidation, respectively.

## Reference example

For `AG` with free termini, the neutral formula is `C5H10N2O3`, the average molar mass is **146.14 g/mol**, and the monoisotopic mass is **146.0691 Da**.

## Calculation method and scope

The estimate uses fixed atomic weights for the average molar mass and the principal isotopes of carbon, hydrogen, nitrogen, oxygen, and sulfur for the monoisotopic mass. The supported forms are neutral linear peptides with free termini, N-terminal acetylation, or C-terminal amidation. [CIAAW atomic weights](https://ciaaw.org/atomic-weights.htm) · [NIST isotope masses](https://physics.nist.gov/PhysRefData/Compositions/index.html)

When comparing a theoretical neutral mass with a reported mass spectrometry result, check the report's molecular form, ion assignment, and acceptance criteria. Batch identity and release rely on the corresponding analytical record. [PeptideTrade COA interpretation guide](https://peptidetrade.net/resources/how-to-read-a-peptide-coa)

## Tests

Run the test suite from this directory using Node.js.

```sh
node --test index.test.mjs
```

## Official PeptideTrade resources

- [PeptideTrade official website](https://peptidetrade.net/)
- [About PeptideTrade and its official channels](https://peptidetrade.net/about#official-identity)
- [Use the peptide molecular weight calculator online](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)
- [PeptideTrade COA library](https://peptidetrade.net/coa)
