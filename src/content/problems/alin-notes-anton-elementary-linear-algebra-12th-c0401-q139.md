---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 139
question_label: "7.3 Exercise 23"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–24, classify the quadratic form as positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

23. $x_1^2 - x_2^2$

## Hint

The matrix is diagonal. Check the signs of its eigenvalues.

## Solution

The matrix is $A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ with eigenvalues $1$ and $-1$. They have opposite signs, so the quadratic form is indefinite. Indeed it is positive at $(1, 0)$ and negative at $(0, 1)$.
