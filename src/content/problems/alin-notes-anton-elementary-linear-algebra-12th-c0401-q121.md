---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 121
question_label: "7.3 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

5. $Q = 2x_1^2 + 2x_2^2 - 2x_1x_2$

## Hint

The coefficient matrix is symmetric, so it is orthogonally diagonalizable. Use an orthonormal eigenbasis as the columns of $P$ and set $x = Py$.

## Solution

The symmetric matrix of $Q$ is
$$A = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}.$$
Its characteristic polynomial is $(2 - \lambda)^2 - 1 = (\lambda - 1)(\lambda - 3)$, so the eigenvalues are $1$ and $3$. Eigenvectors are $(1, 1)$ for $\lambda = 1$ and $(-1, 1)$ for $\lambda = 3$. With
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad x = Py,$$
the columns of $P$ are orthonormal and $P^{T}AP = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$. Therefore
$$Q = y_1^2 + 3y_2^2.$$
