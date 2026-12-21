---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

Let $x_1$, $x_2$, and $x_3$ be distinct real numbers such that $x_1 < x_2 < x_3$ and let $T : P_2 \to R^3$ be the function defined by the formula
$$T(p(x)) = \begin{bmatrix} p(x_1) \\ p(x_2) \\ p(x_3) \end{bmatrix}.$$

(a) Show that $T$ is a linear transformation.

(b) Show that $T$ is one-to-one.

(c) Verify that if $a_1$, $a_2$, and $a_3$ are any real numbers, then
$$T^{-1}\left(\begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix}\right) = a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$$
where
$$P_1(x) = \frac{(x - x_2)(x - x_3)}{(x_1 - x_2)(x_1 - x_3)}, \quad P_2(x) = \frac{(x - x_1)(x - x_3)}{(x_2 - x_1)(x_2 - x_3)}, \quad P_3(x) = \frac{(x - x_1)(x - x_2)}{(x_3 - x_1)(x_3 - x_2)}.$$

(d) What relationship exists between the graph of the function
$$a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$$
and the points $(x_1, a_1)$, $(x_2, a_2)$, and $(x_3, a_3)$?

## Hint

The polynomials $P_i$ are the Lagrange basis polynomials: $P_i(x_j)$ equals $1$ when $i = j$ and $0$ otherwise.

## Solution

(a) Evaluation at a fixed point is linear, and so is each component of $T$: $T(p + q) = T(p) + T(q)$ and $T(kp) = kT(p)$.

(b) If $T(p) = \mathbf{0}$, then $p$ has the three distinct roots $x_1, x_2, x_3$. Since $\deg p \le 2$, $p$ is the zero polynomial. Hence $\ker T = \{0\}$ and $T$ is one-to-one.

(c) The denominators are nonzero because the $x_i$ are distinct. Direct substitution gives
$$P_i(x_j) = \begin{cases} 1 & i = j, \\ 0 & i \neq j. \end{cases}$$
Therefore
$$T(a_1P_1 + a_2P_2 + a_3P_3) = \begin{bmatrix} a_1P_1(x_1) + a_2P_2(x_1) + a_3P_3(x_1) \\ a_1P_1(x_2) + a_2P_2(x_2) + a_3P_3(x_2) \\ a_1P_1(x_3) + a_2P_2(x_3) + a_3P_3(x_3) \end{bmatrix} = \begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix}.$$
Since $T$ is one-to-one, this proves the formula for $T^{-1}$.

(d) The graph of $y = a_1P_1(x) + a_2P_2(x) + a_3P_3(x)$ is the unique parabola through the three points $(x_1, a_1)$, $(x_2, a_2)$, $(x_3, a_3)$, since it has degree at most 2 and takes the value $a_i$ at $x_i$. This is the Lagrange interpolation polynomial of the three points.
