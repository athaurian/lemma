---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 9-14, use the arrow technique to evaluate the determinant.

$$\begin{vmatrix} -2 & 1 & 4 \\ 3 & 5 & -7 \\ 1 & 6 & 2 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals.

## Solution

Copy the first two columns to the right of the determinant:

$$\begin{array}{ccc|cc} -2 & 1 & 4 & -2 & 1 \\ 3 & 5 & -7 & 3 & 5 \\ 1 & 6 & 2 & 1 & 6 \end{array}$$

Products down the diagonals:

$$(-2)(5)(2) + (1)(-7)(1) + (4)(3)(6) = -20 - 7 + 72 = 45.$$

Products up the diagonals:

$$(4)(5)(1) + (-2)(-7)(6) + (1)(3)(2) = 20 + 84 + 6 = 110.$$

Hence

$$\begin{vmatrix} -2 & 1 & 4 \\ 3 & 5 & -7 \\ 1 & 6 & 2 \end{vmatrix} = 45 - 110 = -65.$$

## Rubric Notes

Official answer key (p. 748, Answers to Exercises): $-65$
