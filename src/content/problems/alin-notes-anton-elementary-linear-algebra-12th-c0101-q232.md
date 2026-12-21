---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q232"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q232.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 2 & 1 & 3 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{bmatrix}$$

## Hint

Interchange the first two rows to put a $1$ in the pivot position, then eliminate below it.

## Solution

Interchange rows 1 and 2, which changes the sign:

$$\begin{vmatrix} 2 & 1 & 3 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{vmatrix} = -\begin{vmatrix} 1 & 0 & 1 & 1 \\ 2 & 1 & 3 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{vmatrix}.$$

Apply $R_{2} \leftarrow R_{2} - 2R_{1}$, then $R_{3} \leftarrow R_{3} - 2R_{2}$ and $R_{4} \leftarrow R_{4} - R_{2}$:

$$= -\begin{vmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & -1 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 1 & 4 \end{vmatrix}.$$

Finally $R_{4} \leftarrow R_{4} + R_{3}$ gives an upper triangular matrix:

$$= -\begin{vmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & -1 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 0 & 6 \end{vmatrix} = -(1)(1)(-1)(6) = 6.$$
