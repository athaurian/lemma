---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q49.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

6. $\begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}$

## Hint

For (a) expand along the second row or second column. For (b) use row 3 to clear the rest of the first column.

## Solution

(a) Expanding along the second row,

$$\det = -3\begin{vmatrix} 1 & 4 \\ -2 & 2 \end{vmatrix} + 0 - 2\begin{vmatrix} -5 & 1 \\ 1 & -2 \end{vmatrix} = -3(10) - 2(9) = -48.$$

(b) Replace row 1 by row 1 plus 5 times row 3 and row 2 by row 2 minus 3 times row 3:

$$\begin{bmatrix} 0 & -9 & 14 \\ 0 & 6 & -4 \\ 1 & -2 & 2 \end{bmatrix}.$$

Expanding along the first column (the $1$ in row 3 has cofactor sign $+1$):

$$\det = \begin{vmatrix} -9 & 14 \\ 6 & -4 \end{vmatrix} = 36 - 84 = -48.$$

Both methods agree: $\det = -48$.
