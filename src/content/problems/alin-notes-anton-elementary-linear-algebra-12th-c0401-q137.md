---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 137
question_label: "7.3 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–24, classify the quadratic form as positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

21. $(x_1 - x_2)^2$

## Hint

Expand the square first, then test whether the form can be zero at a nonzero vector.

## Solution

Expanding gives
$$(x_1 - x_2)^2 = x_1^2 - 2x_1x_2 + x_2^2 = x^{T}Ax, \qquad A = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}.$$
The eigenvalues of $A$ are $2$ and $0$, both nonnegative, so the form is positive semidefinite. It is not positive definite because it equals $0$ at $(1, 1) \neq \mathbf{0}$.
