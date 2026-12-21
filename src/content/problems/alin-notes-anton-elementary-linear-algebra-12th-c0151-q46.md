---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q46.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

3. $\begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}$

## Hint

For (a) expand along the first column because it contains a zero. For (b) use the $-1$ in the first column to clear the $-3$.

## Solution

(a) Expanding along the first column,

$$\det = -1\begin{vmatrix} 2 & -1 \\ 1 & 1 \end{vmatrix} - 3\begin{vmatrix} 5 & 2 \\ 2 & -1 \end{vmatrix} = -1(3) - 3(-9) = -3 + 27 = 24.$$

(b) Replace row 3 by row 3 minus 3 times row 1:

$$\begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ 0 & -14 & -5 \end{bmatrix}.$$

Expanding along the first column leaves $-1 \cdot \begin{vmatrix} 2 & -1 \\ -14 & -5 \end{vmatrix} = -1(-10 - 14) = 24$.

Both methods agree: $\det = 24$.
