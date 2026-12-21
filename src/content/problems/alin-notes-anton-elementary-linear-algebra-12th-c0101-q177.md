---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q177.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, use the arrow technique of Figure 2.1.1 to evaluate the determinant.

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
