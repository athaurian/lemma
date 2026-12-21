---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 172
question_label: "7.4 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q172.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, find the critical points of $f$, if any, and classify them as relative maxima, relative minima, or saddle points.

$$f(x, y) = x^3 + y^3 - 3x - 3y$$

## Hint

Set the gradient equal to zero and then test the Hessian $\begin{bmatrix} 6x & 0 \\ 0 & 6y \end{bmatrix}$ at each critical point.

## Solution

The gradient is
$$\nabla f = (3x^2 - 3,\ 3y^2 - 3),$$
so the critical points satisfy $x = \pm 1$ and $y = \pm 1$, namely $(1, 1)$, $(1, -1)$, $(-1, 1)$, and $(-1, -1)$.

The Hessian is
$$H = \begin{bmatrix} 6x & 0 \\ 0 & 6y \end{bmatrix}.$$
At $(1, 1)$ the eigenvalues are $6$ and $6$, so $(1, 1)$ is a relative minimum. At $(-1, -1)$ the eigenvalues are $-6$ and $-6$, so $(-1, -1)$ is a relative maximum. At $(1, -1)$ and $(-1, 1)$ the eigenvalues are $6$ and $-6$, so both points are saddle points.
