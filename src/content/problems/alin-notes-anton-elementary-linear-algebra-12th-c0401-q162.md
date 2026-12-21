---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 162
question_label: "7.4 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q162.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 + z^2 = 1$ and determine the values of $x$, $y$, and $z$ at which the maximum and minimum occur.

$$2x^2 + y^2 + z^2 + 2xy + 2xz$$

## Hint

Write the form as $\mathbf{x}^T A\mathbf{x}$ with $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$ and compute its eigenvalues.

## Solution

The symmetric matrix is
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$
Its characteristic polynomial is
$$\det(\lambda I - A) = \lambda(\lambda - 1)(\lambda - 3),$$
so the eigenvalues are $0$, $1$, and $3$. On the unit sphere:
- the maximum is $3$, attained at the unit eigenvectors of $3$. Solving $(A - 3I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = \pm\frac{1}{\sqrt{6}}(2, 1, 1)$.
- the minimum is $0$, attained at the unit eigenvectors of $0$. Solving $A\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = \pm\frac{1}{\sqrt{3}}(1, -1, -1)$.
