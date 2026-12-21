---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q176.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, use the arrow technique of Figure 2.1.1 to evaluate the determinant.

$$\begin{vmatrix} -2 & 7 & 6 \\ 5 & 1 & -2 \\ 3 & 8 & 4 \end{vmatrix}$$

## Hint

Repeat the first two columns to the right of the array, add the three products down the diagonals, and subtract the three products up the diagonals.

## Solution

Copy the first two columns to the right of the determinant:

$$\begin{array}{ccc|cc} -2 & 7 & 6 & -2 & 7 \\ 5 & 1 & -2 & 5 & 1 \\ 3 & 8 & 4 & 3 & 8 \end{array}$$

Products down the diagonals:

$$(-2)(1)(4) + (7)(-2)(3) + (6)(5)(8) = -8 - 42 + 240 = 190.$$

Products up the diagonals:

$$(6)(1)(3) + (-2)(-2)(8) + (7)(5)(4) = 18 + 32 + 140 = 190.$$

Hence

$$\begin{vmatrix} -2 & 7 & 6 \\ 5 & 1 & -2 \\ 3 & 8 & 4 \end{vmatrix} = 190 - 190 = 0.$$
