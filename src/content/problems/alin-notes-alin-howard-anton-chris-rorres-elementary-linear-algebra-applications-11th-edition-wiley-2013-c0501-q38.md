---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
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

Evaluation at a fixed point is linear in the polynomial. For (c), count roots of a polynomial of degree at most 2.

## Solution

(a) $T(x^2 + 5x + 6) = \begin{bmatrix} 1 - 5 + 6 \\ 6 \\ 1 + 5 + 6 \end{bmatrix} = \begin{bmatrix} 2 \\ 6 \\ 12 \end{bmatrix}$.

(b) For polynomials $p, q$ and a scalar $k$, $T(p + q)$ has entries $(p+q)(t) = p(t) + q(t)$ at $t = -1, 0, 1$, so $T(p+q) = T(p) + T(q)$. Similarly $T(kp)$ has entries $kp(t)$, so $T(kp) = kT(p)$. Hence $T$ is linear.

(c) If $T(p) = \mathbf{0}$, then $p(-1) = p(0) = p(1) = 0$. A nonzero polynomial of degree at most 2 has at most 2 distinct roots, so $p$ must be the zero polynomial. Thus $\ker(T) = \{0\}$ and $T$ is one-to-one.

(d) We need $p(-1) = 0$, $p(0) = 3$, $p(1) = 0$. Write $p(x) = ax^2 + bx + c$. Then $c = 3$, $a - b + 3 = 0$ and $a + b + 3 = 0$. Adding gives $2a + 6 = 0$, so $a = -3$ and $b = 0$. Hence
$$p(x) = -3x^2 + 3.$$

(e) The graph is the downward parabola $y = 3 - 3x^2$ with vertex $(0, 3)$ and $x$-intercepts $(\pm 1, 0)$.
