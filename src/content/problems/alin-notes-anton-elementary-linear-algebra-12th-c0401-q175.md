---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 175
question_label: "7.4 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. a. Show that the functions $f(x, y) = x^4 + y^4$ and $g(x, y) = x^4 - y^4$ have a critical point at $(0, 0)$ but the second derivative test is inconclusive at that point.

b. Give a reasonable argument to show that $f$ has a relative minimum at $(0, 0)$ and $g$ has a saddle point at $(0, 0)$.

## Hint

Compute the Hessian at the origin. For the classification, look at the sign of each function near the origin instead of at second-order terms.

## Solution

**a.** For $f(x, y) = x^4 + y^4$ the gradient is $(4x^3, 4y^3)$, which vanishes only at $(0, 0)$. For $g(x, y) = x^4 - y^4$ the gradient is $(4x^3, -4y^3)$, which also vanishes only at $(0, 0)$. The Hessians at the origin are
$$H_f(0, 0) = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = H_g(0, 0),$$
so the second derivative test is inconclusive.

**b.** For every $(x, y)$,
$$f(x, y) = x^4 + y^4 \ge 0 = f(0, 0),$$
with equality only at the origin, so $f$ has a relative (indeed absolute) minimum at $(0, 0)$.

For $g$, $g(0, 0) = 0$, while $g(t, 0) = t^4 > 0$ and $g(0, t) = -t^4 < 0$ for every $t \neq 0$. Every neighborhood of the origin therefore contains points where $g$ is larger than $g(0, 0)$ and points where it is smaller, so $g$ has a saddle point at $(0, 0)$.
