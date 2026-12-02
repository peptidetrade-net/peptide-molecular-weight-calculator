# Peptide Molecular Weight Calculator releases

## Version 1.0.0

First tagged release of the PeptideTrade calculator. The JavaScript module calculates the neutral molecular formula, average molar mass (g/mol) and monoisotopic mass (Da) for linear peptides made from standard amino acids. It supports free termini, N-terminal acetylation and C-terminal amidation. [Official calculator](https://peptidetrade.net/tools/peptide-molecular-weight-calculator)

- The README records the exact atomic constants and all four terminal configurations for `AG` (alanine–glycine).
- `CITATION.cff` records PeptideTrade as the author and identifies this source version.
- `node --test index.test.mjs` verifies the mass calculations, terminal adjustments and input validation.

For COA comparisons, use the reported molecular form, ion assignment and acceptance criterion. [PeptideTrade COA interpretation guide](https://peptidetrade.net/resources/how-to-read-a-peptide-coa)
