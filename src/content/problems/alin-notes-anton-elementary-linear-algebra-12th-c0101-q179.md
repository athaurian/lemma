---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q179.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, use the arrow technique of Figure 2.1.1 to evaluate the determinant.

$$\begin{vmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals. The first row has two zeros, so four of the six diagonal products vanish.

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
