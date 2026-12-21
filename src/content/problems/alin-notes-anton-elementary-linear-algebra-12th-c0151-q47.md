---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q47.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

4. $\begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}$

## Hint

In (b), subtract multiples of the first row from the other rows and watch the second and third rows become proportional.

## Solution

(a) Expanding along the first row,

$$\det = -1(45 - 48) - (-2)(36 - 42) + (-3)(32 - 35) = 3 - 12 + 9 = 0.$$

(b) Replace row 2 by row 2 minus 4 times row 1 and row 3 by row 3 minus 7 times row 1:

$$\begin{bmatrix} -1 & -2 & -3 \\ 0 & 3 & 6 \\ 0 & 6 & 12 \end{bmatrix}.$$

The new second and third rows are proportional, so the determinant is zero.

Both methods agree: $\det = 0$.
