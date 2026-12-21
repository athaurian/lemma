---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q91.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : P_2 \to R^3$ be the function defined by the formula

$$T(p(x)) = \begin{bmatrix} p(-1) \\ p(0) \\ p(1) \end{bmatrix}.$$

(a) Find $T(x^2 + 5x + 6)$.

(b) Show that $T$ is a linear transformation.

(c) Show that $T$ is one-to-one.

(d) Find $T^{-1}(0, 3, 0)$.

(e) Sketch the graph of the polynomial in part (d).

## Hint

For (c) find the kernel, and for (d) interpolate a quadratic through $(-1, 0)$, $(0, 3)$, and $(1, 0)$.

## Solution

(a) $p(x) = x^2 + 5x + 6$ gives $p(-1) = 1 - 5 + 6 = 2$, $p(0) = 6$, $p(1) = 1 + 5 + 6 = 12$, so

$$T(x^2 + 5x + 6) = \begin{bmatrix} 2 \\ 6 \\ 12 \end{bmatrix}.$$

(b) Evaluation at a fixed point is linear, and a vector of evaluations inherits linearity: $T(p + q) = T(p) + T(q)$ and $T(kp) = kT(p)$ componentwise.

(c) If $T(p) = 0$, then the quadratic $p$ has three distinct roots $-1, 0, 1$, which forces $p = 0$. Thus the kernel is trivial and $T$ is one-to-one (both spaces have dimension 3, so $T$ is also onto).

(d) We need $p(-1) = 0$, $p(0) = 3$, $p(1) = 0$. Writing $p(x) = ax^2 + bx + c$: $c = 3$, $a - b + 3 = 0$, $a + b + 3 = 0$. Adding gives $2a + 6 = 0$, so $a = -3$ and $b = 0$. Hence

$$T^{-1}(0, 3, 0) = -3x^2 + 3.$$

(e) The graph is a parabola opening downward with vertex $(0, 3)$ and $x$-intercepts $(\pm 1, 0)$.
