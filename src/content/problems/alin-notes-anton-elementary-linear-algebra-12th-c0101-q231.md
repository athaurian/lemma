---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q231"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q231.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 3 & 6 & -9 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{bmatrix}$$

## Hint

Factor $3$ out of the first row, clear the first column, then interchange two rows to reach triangular form.

## Solution

Factor $3$ out of row 1:

$$\begin{vmatrix} 3 & 6 & -9 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{vmatrix} = 3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 0 & -2 \\ -2 & 1 & 5 \end{vmatrix}.$$

Apply $R_{3} \leftarrow R_{3} + 2R_{1}$:

$$= 3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 0 & -2 \\ 0 & 5 & -1 \end{vmatrix}.$$

Interchanging rows 2 and 3 changes the sign:

$$= -3\begin{vmatrix} 1 & 2 & -3 \\ 0 & 5 & -1 \\ 0 & 0 & -2 \end{vmatrix}.$$

The last determinant is upper triangular, so it is the product of its diagonal entries:

$$= -3(1)(5)(-2) = 30.$$
