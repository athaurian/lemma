---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 135
question_label: "7.3 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q135.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–24, classify the quadratic form as positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

19. $x_1^2 + x_2^2$

## Hint

Write the form as $x^{T}Ax$ and examine the eigenvalues of the symmetric matrix $A$.

## Solution

The matrix is $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ with eigenvalues $1$ and $1$. Both are positive, so the quadratic form is positive definite.
