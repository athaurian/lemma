---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q233"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q233.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 1 & 3 & 0 \\ -2 & 4 & 1 \\ 5 & -2 & 2 \end{bmatrix}$$

## Hint

Use the $1$ in position $(1,1)$ to clear the rest of the first column.

## Solution

Apply $R_{2} \leftarrow R_{2} + 2R_{1}$ and $R_{3} \leftarrow R_{3} - 5R_{1}$, neither of which changes the determinant:

$$\begin{vmatrix} 1 & 3 & 0 \\ -2 & 4 & 1 \\ 5 & -2 & 2 \end{vmatrix} = \begin{vmatrix} 1 & 3 & 0 \\ 0 & 10 & 1 \\ 0 & -17 & 2 \end{vmatrix}.$$

Expanding along the first column,

$$= 1\begin{vmatrix} 10 & 1 \\ -17 & 2 \end{vmatrix} = (10)(2) - (1)(-17) = 20 + 17 = 37.$$
