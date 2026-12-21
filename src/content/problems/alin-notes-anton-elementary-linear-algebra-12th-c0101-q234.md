---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q234"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q234.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 1 & 3 & 1 & 5 & 3 \\ -2 & -7 & 0 & -4 & 2 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 2 & 1 & 1 \\ 0 & 0 & 0 & 1 & 1 \end{bmatrix}$$

## Hint

Clear the first column with row 1, then use row 3 to clear the entry below its pivot.

## Solution

Apply $R_{2} \leftarrow R_{2} + 2R_{1}$:

$$\begin{vmatrix} 1 & 3 & 1 & 5 & 3 \\ -2 & -7 & 0 & -4 & 2 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 2 & 1 & 1 \\ 0 & 0 & 0 & 1 & 1 \end{vmatrix} = \begin{vmatrix} 1 & 3 & 1 & 5 & 3 \\ 0 & -1 & 2 & 6 & 8 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 2 & 1 & 1 \\ 0 & 0 & 0 & 1 & 1 \end{vmatrix}.$$

Then $R_{4} \leftarrow R_{4} - 2R_{3}$ and $R_{5} \leftarrow R_{5} - R_{4}$:

$$= \begin{vmatrix} 1 & 3 & 1 & 5 & 3 \\ 0 & -1 & 2 & 6 & 8 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 & 2 \end{vmatrix}.$$

The matrix is now upper triangular, so the determinant is the product of the diagonal entries:

$$= (1)(-1)(1)(1)(2) = -2.$$
