---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 4"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q47"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

20. The matrix in Exercise 4: $\begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}$

## Hint

Compute the determinant first. If it is zero, stop.

## Solution

From Exercise 4, $\det = 0$. Since the determinant is zero, the adjoint method cannot produce an inverse (the formula would divide by zero), and the matrix has no inverse.
