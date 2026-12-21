---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q48.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

5. $\begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}$

## Hint

For (a) expand along the first column. For (b) replace row 1 by row 1 minus 3 times row 2.

## Solution

(a) Expanding along the first row,

$$\det = 3\begin{vmatrix} 1 & 1 \\ 4 & 2 \end{vmatrix} - 0 + (-1)\begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} = 3(-2) - 4 = -10.$$

(b) Replace row 1 by row 1 minus 3 times row 2:

$$\begin{bmatrix} 0 & -3 & -4 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}.$$

Expanding along the first column, the only nonzero term is $1$ in row 2 with cofactor sign $-1$:

$$\det = -1 \cdot \begin{vmatrix} -3 & -4 \\ 4 & 2 \end{vmatrix} = -1(-6 + 16) = -10.$$

Both methods agree: $\det = -10$.
