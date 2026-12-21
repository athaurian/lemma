---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 123
question_label: "7.3 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

7. $Q = 3x_1^2 + 4x_2^2 + 5x_3^2 + 4x_1x_2 - 4x_2x_3$

## Hint

Write $Q = x^{T}Ax$ with $A$ symmetric, find an orthonormal eigenbasis of $A$, and substitute $x = Py$.

## Solution

The symmetric matrix of $Q$ is
$$A = \begin{bmatrix} 3 & 2 & 0 \\ 2 & 4 & -2 \\ 0 & -2 & 5 \end{bmatrix}.$$
Expanding $\det(A - \lambda I)$ gives
$$-\lambda^3 + 12\lambda^2 - 39\lambda + 28 = -(\lambda - 1)(\lambda - 4)(\lambda - 7),$$
so the eigenvalues are $1$, $4$, and $7$. Corresponding eigenvectors are $(-2, 2, 1)$, $(2, 1, 2)$, and $(-1, -2, 2)$, each of length $3$. With
$$P = \frac{1}{3}\begin{bmatrix} -2 & 2 & -1 \\ 2 & 1 & -2 \\ 1 & 2 & 2 \end{bmatrix}, \qquad x = Py,$$
the matrix $P$ is orthogonal and $P^{T}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 7 \end{bmatrix}$, so
$$Q = y_1^2 + 4y_2^2 + 7y_3^2.$$
