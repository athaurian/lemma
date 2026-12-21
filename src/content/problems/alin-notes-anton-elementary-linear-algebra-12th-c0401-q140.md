---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 140
question_label: "7.3 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q140.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–24, classify the quadratic form as positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

24. $x_1x_2$

## Hint

The matrix of $x_1x_2$ has zero diagonal and off-diagonal entries $1/2$. Its eigenvalues are easy to read off.

## Solution

Here
$$x_1x_2 = x^{T}Ax, \qquad A = \begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}.$$
The eigenvalues of $A$ are $1/2$ and $-1/2$. They have opposite signs, so the form is indefinite. Indeed it is positive at $(1, 1)$ and negative at $(1, -1)$.
