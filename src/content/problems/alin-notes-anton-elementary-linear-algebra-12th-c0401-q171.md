---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 171
question_label: "7.4 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q171.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, find the critical points of $f$, if any, and classify them as relative maxima, relative minima, or saddle points.

$$f(x, y) = x^2 + 2y^2 - x^2y$$

## Hint

Set the gradient equal to zero, then test the Hessian $\begin{bmatrix} 2 - 2y & -2x \\ -2x & 4 \end{bmatrix}$ at each critical point.

## Solution

The gradient is
$$\nabla f = (2x - 2xy,\ 4y - x^2) = (2x(1 - y),\ 4y - x^2).$$
Setting it equal to zero gives $2x(1 - y) = 0$ and $x^2 = 4y$. If $x = 0$ then $y = 0$, and if $y = 1$ then $x = \pm 2$. The critical points are $(0, 0)$, $(2, 1)$, and $(-2, 1)$.

The Hessian is
$$H = \begin{bmatrix} 2 - 2y & -2x \\ -2x & 4 \end{bmatrix}.$$
At $(0, 0)$, $H = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix}$ is positive definite, so $(0, 0)$ is a relative minimum. At $(\pm 2, 1)$, $H = \begin{bmatrix} 0 & \mp 4 \\ \mp 4 & 4 \end{bmatrix}$ has determinant $-16 < 0$, so both points are saddle points.
