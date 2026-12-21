---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q190.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, find all values of $x$ for which $A$ is invertible.

27. $A=\begin{bmatrix}x-1&x^2&x^4\\0&x+2&x^3\\0&0&x-4\end{bmatrix}$

## Hint

The matrix is triangular, so its determinant is the product of its diagonal entries. It is invertible exactly when that product is nonzero.

## Solution

$A$ is upper triangular, so

$$\det(A)=(x-1)(x+2)(x-4)$$

The matrix is invertible exactly when this product is nonzero, that is, for

$$x\neq1,\qquad x\neq-2,\qquad x\neq4$$

So $A$ is invertible for all $x$ in $\mathbb{R}\setminus\{1,-2,4\}$.
