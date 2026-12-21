---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q235"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q235.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 1 & -2 & 3 & 1 \\ 5 & -9 & 6 & 3 \\ -1 & 2 & -6 & -2 \\ 2 & 8 & 6 & 1 \end{bmatrix}$$

## Hint

Use the $1$ in position $(1,1)$ to clear the rest of the first column, then continue the elimination.

## Solution

Apply $R_{2} \leftarrow R_{2} - 5R_{1}$, $R_{3} \leftarrow R_{3} + R_{1}$ and $R_{4} \leftarrow R_{4} - 2R_{1}$:

$$\begin{vmatrix} 1 & -2 & 3 & 1 \\ 5 & -9 & 6 & 3 \\ -1 & 2 & -6 & -2 \\ 2 & 8 & 6 & 1 \end{vmatrix} = \begin{vmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 12 & 0 & -1 \end{vmatrix}.$$

Then $R_{4} \leftarrow R_{4} - 12R_{2}$:

$$= \begin{vmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 0 & 108 & 23 \end{vmatrix}.$$

Expanding successively along the first columns leaves

$$= (1)(1)\begin{vmatrix} -3 & -1 \\ 108 & 23 \end{vmatrix} = (-3)(23) - (-1)(108) = -69 + 108 = 39.$$
