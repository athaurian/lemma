---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 157
question_label: "7.4 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q157.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

$$5x^2 - y^2$$

## Hint

The quadratic form has matrix $\operatorname{diag}(5, -1)$, so on the unit circle its extreme values are the eigenvalues.

## Solution

The quadratic form is $q(x,y) = \mathbf{x}^T A\mathbf{x}$ with
$$A = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}.$$
The eigenvalues are $5$ and $-1$, with unit eigenvectors $(1, 0)$ and $(0, 1)$. On the unit circle the maximum of $q$ is the largest eigenvalue and the minimum is the smallest eigenvalue, so the maximum is $5$ at $(x, y) = (\pm 1, 0)$ and the minimum is $-1$ at $(x, y) = (0, \pm 1)$.

Directly, $5x^2 - y^2 = 6x^2 - 1$ on the circle, and $0 \le x^2 \le 1$ gives the same range $[-1, 5]$.
