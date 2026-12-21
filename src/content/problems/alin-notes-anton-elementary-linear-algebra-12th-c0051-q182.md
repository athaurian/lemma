---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q182.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–22, determine by inspection whether the matrix is invertible.

19. $\begin{bmatrix}0&6&-1\\0&7&-4\\0&0&-2\end{bmatrix}$

## Hint

A triangular matrix is invertible exactly when all of its diagonal entries are nonzero.

## Solution

The matrix is upper triangular, so its determinant is the product of its diagonal entries, $0\cdot7\cdot(-2)=0$. Because one diagonal entry is zero, the matrix is not invertible.
