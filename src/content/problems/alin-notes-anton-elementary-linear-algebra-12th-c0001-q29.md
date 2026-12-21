---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q29.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, determine whether the matrix is in row echelon form, reduced row echelon form, both, or neither.

a. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

c. $\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

d. $\begin{bmatrix} 1 & 0 & 3 & 1 \\ 0 & 1 & 2 & 4 \end{bmatrix}$

e. $\begin{bmatrix} 1 & 2 & 0 & 3 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

f. $\begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$

g. $\begin{bmatrix} 1 & -7 & 5 & 5 \\ 0 & 1 & 3 & 2 \end{bmatrix}$

## Hint

Check the four conditions in order: leading 1's, zero rows at the bottom, leading 1's moving right, and zeros above as well as below each leading 1. Only the last condition separates reduced from ordinary echelon form.

## Solution

a. Both: this is the $3 \times 3$ identity.

b. Both: leading 1's in columns 1 and 2, a zero row at the bottom, and zeros elsewhere in those columns.

c. Both: leading 1's in columns 2 and 3, with a zero row at the bottom.

d. Both: leading 1's in columns 1 and 2, and the other entries of those columns are zero.

e. Both: leading 1's in columns 1, 3, and 5, with the zero row at the bottom.

f. Both: the zero matrix has no leading entries and every row is a zero row.

g. Row echelon form only: the leading 1's are in order, but the entry $-7$ above the second leading 1 must be zero for reduced form.
