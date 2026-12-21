---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q230"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q230.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 3 & -6 & 9 \\ -2 & 7 & -2 \\ 0 & 1 & 5 \end{bmatrix}$$

## Hint

Factor $3$ out of the first row, then clear the first column with $R_{2} \leftarrow R_{2} + 2R_{1}$.

## Solution

Factor $3$ out of row 1:

$$\begin{vmatrix} 3 & -6 & 9 \\ -2 & 7 & -2 \\ 0 & 1 & 5 \end{vmatrix} = 3\begin{vmatrix} 1 & -2 & 3 \\ -2 & 7 & -2 \\ 0 & 1 & 5 \end{vmatrix}.$$

Apply $R_{2} \leftarrow R_{2} + 2R_{1}$, which does not change the determinant:

$$= 3\begin{vmatrix} 1 & -2 & 3 \\ 0 & 3 & 4 \\ 0 & 1 & 5 \end{vmatrix}.$$

Expanding along the first column,

$$= 3(1)\begin{vmatrix} 3 & 4 \\ 1 & 5 \end{vmatrix} = 3(15 - 4) = 3 \cdot 11 = 33.$$
