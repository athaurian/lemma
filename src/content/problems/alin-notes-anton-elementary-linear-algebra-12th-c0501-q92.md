---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

Let $x_1, x_2$, and $x_3$ be distinct real numbers such that

$$x_1 < x_2 < x_3$$

and let $T : P_2 \to R^3$ be the function defined by the formula

$$T(p(x)) = \begin{bmatrix} p(x_1) \\ p(x_2) \\ p(x_3) \end{bmatrix}.$$

(a) Show that $T$ is a linear transformation.

(b) Show that $T$ is one-to-one.

(c) Verify that if $a_1, a_2$, and $a_3$ are any real numbers, then

$$T^{-1}\left(\begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix}\right) = a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$$

where

$$P_1(x) = \frac{(x - x_2)(x - x_3)}{(x_1 - x_2)(x_1 - x_3)}$$
$$P_2(x) = \frac{(x - x_1)(x - x_3)}{(x_2 - x_1)(x_2 - x_3)}$$
$$P_3(x) = \frac{(x - x_1)(x - x_2)}{(x_3 - x_1)(x_3 - x_2)}$$

(d) What relationship exists between the graph of the function $a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$ and the points $(x_1, a_1), (x_2, a_2)$, and $(x_3, a_3)$?

## Hint

For (b), a nonzero quadratic cannot have three distinct roots. For (c) evaluate $P_j$ at the three nodes: $P_j(x_i) = 1$ when $i = j$ and $0$ otherwise.

## Solution

(a) For polynomials $p, q$ and scalars $k$: $T(p + q) = T(p) + T(q)$ and $T(kp) = kT(p)$ componentwise, since evaluation at each $x_i$ is linear.

(b) If $T(p) = 0$, then $p(x_1) = p(x_2) = p(x_3) = 0$. A nonzero polynomial of degree at most 2 has at most two distinct roots, so $p = 0$. Thus $T$ is one-to-one (and since both spaces are three-dimensional, it is invertible).

(c) The Lagrange polynomials satisfy

$$P_j(x_i) = \begin{cases} 1 & i = j \\ 0 & i \neq j \end{cases}$$

(simply substitute: the numerator of $P_j$ vanishes at every $x_i$ with $i \neq j$, and at $x_j$ it equals the denominator). Therefore for $p(x) = a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$,

$$T(p) = \begin{bmatrix} p(x_1) \\ p(x_2) \\ p(x_3) \end{bmatrix} = \begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix},$$

which proves the formula.

(d) The graph of $p(x) = a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$ is the unique parabola (polynomial of degree at most 2) passing through the three points $(x_1, a_1)$, $(x_2, a_2)$, and $(x_3, a_3)$.
