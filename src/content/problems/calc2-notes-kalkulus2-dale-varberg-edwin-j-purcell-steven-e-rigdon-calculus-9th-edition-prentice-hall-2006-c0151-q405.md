---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q405
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q405.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Suppose $h'(x) = x^2(x-1)^2(x-2)$ and $h(0) = 0$. Sketch a graph of $y = h(x)$.

## Hint

Squared factors at $x=0$ and $x=1$ mean the graph is momentarily flat there without turning. Determine the sign of $h'$ on each interval and integrate from the known point to get $h(2)$.

## Solution

The zeros of $h'$ are $x = 0, 1, 2$, with double factors at $0$ and $1$. The sign pattern is
$$\begin{array}{c|cccc} x & (-\infty,0) & (0,1) & (1,2) & (2,\infty) \\ \hline h'(x) & - & - & - & + \end{array}$$
so $h$ decreases until $x = 2$ (flat but still falling at $x=0$ and $x=1$), then increases: $(2, h(2))$ is a local minimum.

$$h(2) = h(0) + \int_0^2 x^2(x-1)^2(x-2)\,dx = -\frac{4}{15}.$$

Since $h' \sim x^5$ for large $|x|$, $h(x) \sim \frac{x^6}{6} \to +\infty$ as $x \to \pm\infty$.

$$h''(x) = 5x^4 - 16x^3 + 15x^2 - 4x = x(x-1)(5x^2 - 11x + 4),$$
so $h'' = 0$ at $x = 0$, $x = 1$, and $x = \frac{11 \pm \sqrt{41}}{10} \approx 0.460,\ 1.740$: these are the inflection points.

Sketch: coming from high on the left, the curve falls, flattening at $x=0$ and $x=1$, bottoms out at $(2, -\tfrac{4}{15})$, then rises steeply with $x^6$-like growth on both ends.

$$\boxed{\text{local min } \left(2,-\tfrac{4}{15}\right), \quad \text{stationary points at } x=0,1, \quad \text{inflections at } x=0,1,\tfrac{11\pm\sqrt{41}}{10}}$$
