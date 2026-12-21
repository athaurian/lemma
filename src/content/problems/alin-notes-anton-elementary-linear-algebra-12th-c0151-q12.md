---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

12. $A = \begin{bmatrix} 1 & 0 & -1 \\ 9 & -1 & 4 \\ 8 & 9 & -1 \end{bmatrix}$

## Hint

Expand along the first row, since it contains a zero.

## Solution

Expanding along the first row,

$$\det(A) = 1\begin{vmatrix} -1 & 4 \\ 9 & -1 \end{vmatrix} - 0 + (-1)\begin{vmatrix} 9 & -1 \\ 8 & 9 \end{vmatrix} = (1 - 36) - (81 + 8) = -35 - 89 = -124.$$

Since $\det(A) = -124 \neq 0$, the matrix is invertible.
