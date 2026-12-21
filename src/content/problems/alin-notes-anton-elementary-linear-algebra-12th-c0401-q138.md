---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 138
question_label: "7.3 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–24, classify the quadratic form as positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

22. $-(x_1 - x_2)^2$

## Hint

This is the negative of the form in Exercise 21, so its eigenvalues are the negatives of those eigenvalues.

## Solution

Expanding gives
$$-(x_1 - x_2)^2 = -x_1^2 + 2x_1x_2 - x_2^2 = x^{T}Ax, \qquad A = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}.$$
The eigenvalues of $A$ are $-2$ and $0$, both nonpositive, so the form is negative semidefinite. It is not negative definite because it equals $0$ at $(1, 1) \neq \mathbf{0}$.
