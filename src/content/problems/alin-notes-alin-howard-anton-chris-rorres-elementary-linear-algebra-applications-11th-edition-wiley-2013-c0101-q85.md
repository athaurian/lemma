---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 13
question_label: "13"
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

$$\begin{vmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals. The first row has two zeros, so four of the six diagonal products are zero.

## Solution

Copy the first two columns to the right of the determinant:

$$\begin{array}{ccc|cc} 3 & 0 & 0 & 3 & 0 \\ 2 & -1 & 5 & 2 & -1 \\ 1 & 9 & -4 & 1 & 9 \end{array}$$

Products down the diagonals:

$$(3)(-1)(-4) + (0)(5)(1) + (0)(2)(9) = 12 + 0 + 0 = 12.$$

Products up the diagonals:

$$(0)(-1)(1) + (3)(5)(9) + (0)(2)(-4) = 0 + 135 + 0 = 135.$$

Hence

$$\begin{vmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{vmatrix} = 12 - 135 = -123.$$

The same value comes from expanding along the first row: $3 \begin{vmatrix} -1 & 5 \\ 9 & -4 \end{vmatrix} = 3(4 - 45) = -123$.

## Rubric Notes

Official answer key (p. 748, Answers to Exercises): $-123$
