---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q84.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-14, use the arrow technique to evaluate the determinant.

$$\begin{vmatrix} -1 & 1 & 2 \\ 3 & 0 & -5 \\ 1 & 7 & 2 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals.

## Solution

Copy the first two columns to the right of the determinant:

$$\begin{array}{ccc|cc} -1 & 1 & 2 & -1 & 1 \\ 3 & 0 & -5 & 3 & 0 \\ 1 & 7 & 2 & 1 & 7 \end{array}$$

Products down the diagonals:

$$(-1)(0)(2) + (1)(-5)(1) + (2)(3)(7) = 0 - 5 + 42 = 37.$$

Products up the diagonals:

$$(2)(0)(1) + (-1)(-5)(7) + (1)(3)(2) = 0 + 35 + 6 = 41.$$

Hence

$$\begin{vmatrix} -1 & 1 & 2 \\ 3 & 0 & -5 \\ 1 & 7 & 2 \end{vmatrix} = 37 - 41 = -4.$$
