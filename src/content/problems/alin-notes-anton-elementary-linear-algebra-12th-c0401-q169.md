---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 169
question_label: "7.4 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, find the critical points of $f$, if any, and classify them as relative maxima, relative minima, or saddle points.

$$f(x, y) = x^3 - 3xy - y^3$$

## Hint

Set the gradient equal to zero and then test the Hessian at each critical point.

## Solution

The gradient is
$$\nabla f = (3x^2 - 3y,\ -3x - 3y^2).$$
Setting it equal to zero gives $y = x^2$ and $x = -y^2$, so $x = -x^4$ and $x(x^3 + 1) = 0$. The critical points are $(0, 0)$ and $(-1, 1)$.

The Hessian is
$$H = \begin{bmatrix} 6x & -3 \\ -3 & -6y \end{bmatrix}.$$
At $(0, 0)$, $H = \begin{bmatrix} 0 & -3 \\ -3 & 0 \end{bmatrix}$ has eigenvalues $3$ and $-3$, so $(0, 0)$ is a saddle point. At $(-1, 1)$, $H = \begin{bmatrix} -6 & -3 \\ -3 & -6 \end{bmatrix}$ has eigenvalues $-3$ and $-9$, so $(-1, 1)$ is a relative maximum.
