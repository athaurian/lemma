---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 167
question_label: "7.4 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q167.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. a. Show that the function $f(x, y) = 4xy - x^4 - y^4$ has critical points at $(0, 0)$, $(1, 1)$, and $(-1, -1)$.

b. Use the Hessian form of the second derivative test to show that $f$ has relative maxima at $(1, 1)$ and $(-1, -1)$ and a saddle point at $(0, 0)$.

## Hint

Set the gradient equal to zero, then evaluate the Hessian $\begin{bmatrix} -12x^2 & 4 \\ 4 & -12y^2 \end{bmatrix}$ at each critical point.

## Solution

**a.** Since $f(x, y) = 4xy - x^4 - y^4$,
$$\nabla f = (4y - 4x^3,\ 4x - 4y^3).$$
Setting this equal to zero gives $y = x^3$ and $x = y^3$, hence $x = x^9$ and $x(x^8 - 1) = 0$. The real solutions are $x = 0, 1, -1$, giving the critical points $(0, 0)$, $(1, 1)$, and $(-1, -1)$.

**b.** The Hessian is
$$H(x, y) = \begin{bmatrix} -12x^2 & 4 \\ 4 & -12y^2 \end{bmatrix}.$$
At $(0, 0)$, $H = \begin{bmatrix} 0 & 4 \\ 4 & 0 \end{bmatrix}$ has eigenvalues $4$ and $-4$, so $H$ is indefinite and $(0, 0)$ is a saddle point. At $(1, 1)$ and $(-1, -1)$, $H = \begin{bmatrix} -12 & 4 \\ 4 & -12 \end{bmatrix}$ has eigenvalues $-8$ and $-16$, so $H$ is negative definite and both points are relative maxima.
