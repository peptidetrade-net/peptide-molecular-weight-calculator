# Peptide Molecular Weight Calculator

**Published by PeptideTrade.** The official website is [peptidetrade.net](https://peptidetrade.net/). [MIT License](LICENSE)

This dependency-free JavaScript calculator takes a standard one-letter amino acid sequence and returns its neutral molecular formula, average molar mass in g/mol, and monoisotopic mass in Da. [Use the calculator on the official website](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)

The reference version is **1.0.0**. [Zenodo DOI 10.5281/zenodo.25647526](https://doi.org/10.5281/zenodo.25647526) · [GitHub release](https://github.com/peptidetrade-net/peptide-molecular-weight-calculator/releases/tag/v1.0.0) · [Citation metadata](CITATION.cff)

## How to use the calculator

1. Paste a sequence using the 20 standard one-letter amino acid codes. Lowercase letters, spaces and line breaks are accepted. Use the checkboxes for supported terminal modifications and keep the sequence field free of numbers or modification notation.
2. Leave both options clear for free termini. Select **N-terminal acetylation**, **C-terminal amidation**, or both to match the peptide you are assessing.
3. Read the results as you type or change an option. The output shows residue count, neutral formula, average molar mass in g/mol and monoisotopic mass in Da.

## Worked examples

Enter `AG` (alanine–glycine) to compare the four terminal configurations for this two-residue sequence.

| Terminal options | Neutral formula | Average molar mass (g/mol) | Monoisotopic mass (Da) |
| --- | --- | ---: | ---: |
| Free termini | `C5H10N2O3` | 146.14 | 146.0691 |
| C-terminal amidation only | `C5H11N3O2` | 145.16 | 145.0851 |
| N-terminal acetylation only | `C7H12N2O4` | 188.18 | 188.0797 |
| N-terminal acetylation and C-terminal amidation | `C7H13N3O3` | 187.20 | 187.0957 |

The calculator reports theoretical values for the neutral molecule. An MS peak is reported as an ion’s mass-to-charge ratio (`m/z`) and depends on the charge and adduct. Check the reported molecular form, ion assignment and acceptance criterion before comparing with a COA. Batch identity and release rely on the corresponding analytical record. [PeptideTrade COA interpretation guide](https://peptidetrade.net/resources/how-to-read-a-peptide-coa)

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

The calculator sums the residue formulas and adds H₂O for free termini. N-terminal acetylation adds C₂H₂O. C-terminal amidation adds one N and one H and removes one O. Apply both adjustments when both options are selected. For each mass convention, sum each element’s atom count multiplied by the corresponding constant.

| Element | Average (g/mol) | Principal isotope | Monoisotopic (Da) |
| --- | ---: | --- | ---: |
| C | 12.0107 | ¹²C | 12 |
| H | 1.00794 | ¹H | 1.0078250319 |
| N | 14.0067 | ¹⁴N | 14.0030740052 |
| O | 15.9994 | ¹⁶O | 15.9949146221 |
| S | 32.065 | ³²S | 31.97207069 |

The table gives the exact constants used by version 1.0.0. CIAAW and NIST provide current reference values and describe the mass conventions. Use the fixed values above to reproduce this version’s results at full precision. [CIAAW atomic weights](https://ciaaw.org/atomic-weights.htm) · [NIST isotope masses](https://www.nist.gov/pml/atomic-weights-and-isotopic-compositions-relative-atomic-masses)

The calculation covers neutral linear peptides made from the 20 standard residues. Salt forms, adducts, charged ions, disulfide bonds, cyclization, conjugates and side-chain modifications fall outside its scope. Paste the sequence without the FASTA header.

## Tests

Run the test suite from this directory using Node.js.

```sh
node --test index.test.mjs
```

## Cite the calculator

peptidetrade.net. (2026). *Peptide Molecular Weight Calculator* (Version 1.0.0) [Computer software]. Zenodo. [https://doi.org/10.5281/zenodo.25647526](https://doi.org/10.5281/zenodo.25647526)

This DOI identifies version 1.0.0. The archive contains the original tagged files and the MIT license that PeptideTrade later issued for this version. To reproduce a result, record the sequence, both terminal settings, mass convention and units alongside the citation.

## License

PeptideTrade licenses the software, tests and documentation in this repository under the [MIT License](LICENSE). This grant includes [v1.0.0](https://github.com/peptidetrade-net/peptide-molecular-weight-calculator/tree/v1.0.0), whose original archive predates the license file.

You may use, modify and distribute the software commercially. Include the copyright and permission notices from [LICENSE](LICENSE) in all copies or substantial portions of the software. Academic citations and links to the project are welcome and optional.

PeptideTrade reserves its trademark and logo rights. The license covers only the contents of this repository. Linked websites, COA records and other external materials retain their own terms.

## Official PeptideTrade resources

- [PeptideTrade official website](https://peptidetrade.net/)
- [About PeptideTrade and its official channels](https://peptidetrade.net/about#official-identity)
- [Use the peptide molecular weight calculator online](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)
- [PeptideTrade COA library](https://peptidetrade.net/coa)
