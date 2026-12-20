---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q403
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q403.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Suppose $f'(x) = (x-2)(x-3)(x-4)$ and $f(2) = 2$. Sketch a graph of $y = f(x)$.

## Hint

The sign of $f'$ on $(-\infty,2)$, $(2,3)$, $(3,4)$, $(4,\infty)$ gives the shape, and $f(x) = f(2) + \int_2^x f'(t)\,dt$ gives the values at the other stationary points.

## Solution

The zeros of $f'$ are $x = 2, 3, 4$, and the sign pattern is:
$$\begin{array}{c|cccc} x & (-\infty,2) & (2,3) & (3,4) & (4,\infty) \\ \hline f'(x) & - & + & - & + \end{array}$$
So $f$ decreases to $(2,2)$, increases to a local maximum at $x=3$, decreases to a local minimum at $x=4$, and increases afterwards.

Using $f(x) = f(2) + \int_2^x (t-2)(t-3)(t-4)\,dt$:
$$f(3) = 2 + \int_2^3 (t-2)(t-3)(t-4)\,dt = 2 + \frac14 = \frac94, \qquad f(4) = 2 + \int_2^4 (t-2)(t-3)(t-4)\,dt = 2 + 0 = 2.$$

Since $(x-2)(x-3)(x-4) = x^3 - 9x^2 + 26x - 24$, the antiderivative behaves like $\frac{x^4}{4}$ at infinity: $f(x) \to +\infty$ as $x \to \pm\infty$.

Inflection points: $f''(x) = 3x^2 - 18x + 26$, whose roots are $x = 3 \pm \frac{\sqrt{3}}{3}$.

Sketch: the curve comes down from high on the left to the local minimum $(2,2)$, climbs to $(3,\tfrac94)$, dips to $(4,2)$, and then rises steeply; the two stationary points at $x=2$ and $x=4$ have equal height.

$$\boxed{\text{local min } (2,2) \text{ and } (4,2), \quad \text{local max } \left(3,\tfrac94\right), \quad \text{inflections at } x = 3 \pm \tfrac{\sqrt{3}}{3}}$$
