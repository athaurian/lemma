---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-14, use the arrow technique to evaluate the determinant.

$$\begin{vmatrix} c & -4 & 3 \\ 2 & 1 & c^{2} \\ 4 & c - 1 & 2 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals. Treat $c$ as an ordinary number.

## Solution

Copy the first two columns to the right of the determinant:

$$\begin{array}{ccc|cc} c & -4 & 3 & c & -4 \\ 2 & 1 & c^{2} & 2 & 1 \\ 4 & c - 1 & 2 & 4 & c - 1 \end{array}$$

Products down the diagonals:

$$(c)(1)(2) + (-4)(c^{2})(4) + (3)(2)(c - 1) = 2c - 16c^{2} + 6c - 6 = -16c^{2} + 8c - 6.$$

Products up the diagonals:

$$(3)(1)(4) + (c)(c^{2})(c - 1) + (-4)(2)(2) = 12 + c^{3}(c - 1) - 16 = c^{4} - c^{3} - 4.$$

Hence

$$\begin{vmatrix} c & -4 & 3 \\ 2 & 1 & c^{2} \\ 4 & c - 1 & 2 \end{vmatrix} = (-16c^{2} + 8c - 6) - (c^{4} - c^{3} - 4) = -c^{4} + c^{3} - 16c^{2} + 8c - 2.$$
