---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q120.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : P_1 \to \mathbb{R}^2$ be the function defined by the formula $T(p(x)) = (p(0), p(1))$.

(a) Find $T(1 - 2x)$.

(b) Show that $T$ is a linear transformation.

(c) Show that $T$ is one-to-one.

(d) Find $T^{-1}(2, 3)$, and sketch its graph.

## Hint

Evaluate the polynomial at $0$ and $1$. For (d) solve $p(0) = 2$ and $p(1) = 3$ for $p(x) = a + bx$.

## Solution

(a) $T(1 - 2x) = (1 - 2 \cdot 0,\ 1 - 2 \cdot 1) = (1, -1)$.

(b) For polynomials $p, q$ and scalars $a, b$,
$$T(ap + bq) = ((ap + bq)(0), (ap + bq)(1)) = a(p(0), p(1)) + b(q(0), q(1)) = aT(p) + bT(q).$$
Hence $T$ is linear.

(c) If $T(p) = (0, 0)$ for $p(x) = \alpha + \beta x$, then $p(0) = \alpha = 0$ and $p(1) = \alpha + \beta = 0$, so $\beta = 0$ and $p$ is the zero polynomial. Thus $\ker(T) = \{0\}$ and $T$ is one-to-one.

(d) We need $p(x) = a + bx$ with $a = p(0) = 2$ and $a + b = p(1) = 3$, hence $a = 2$ and $b = 1$: $p(x) = 2 + x$. Its graph is the line of slope $1$ through the points $(0, 2)$ and $(1, 3)$.
