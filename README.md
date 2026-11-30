# Peptide Molecular Weight Calculator

**Published by PeptideTrade.** The official website is [peptidetrade.net](https://peptidetrade.net/).

This dependency-free JavaScript calculator takes a standard one-letter amino acid sequence and returns its neutral molecular formula, average molar mass in g/mol, and monoisotopic mass in Da. [Use the calculator on the official website](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)

## How to use the calculator

1. Paste a sequence using the 20 standard one-letter amino acid codes. Lowercase letters, spaces and line breaks are accepted. Use the checkboxes for supported terminal modifications and keep the sequence field free of numbers or modification notation.
2. Leave both options clear for free termini. Select **N-terminal acetylation**, **C-terminal amidation**, or both to match the peptide you are assessing.
3. Read the results as you type or change an option. The output shows residue count, neutral formula, average molar mass in g/mol and monoisotopic mass in Da.

## Worked examples

Enter `AG` (alanine–glycine). Both examples have two residues.

| Terminal options | Neutral formula | Average molar mass (g/mol) | Monoisotopic mass (Da) |
| --- | --- | ---: | ---: |
| Free termini | `C5H10N2O3` | 146.14 | 146.0691 |
| C-terminal amidation only | `C5H11N3O2` | 145.16 | 145.0851 |

## Use the JavaScript module

Import the module from Node.js or another JavaScript environment that supports ES modules.

```js
import { calculatePeptideMass } from './index.mjs';

const freeTermini = calculatePeptideMass('AG');
const amidated = calculatePeptideMass('AG', { amidated: true });
console.log(freeTermini.formula); // C5H10N2O3
console.log(amidated.formula);    // C5H11N3O2
```

The module accepts an optional `acetylated` flag for N-terminal acetylation and an `amidated` flag for C-terminal amidation. Both default to `false`. Empty input and unsupported characters throw an error.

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
