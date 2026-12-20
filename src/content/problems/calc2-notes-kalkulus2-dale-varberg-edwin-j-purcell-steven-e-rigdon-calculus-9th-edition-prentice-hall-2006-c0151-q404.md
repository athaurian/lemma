---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q404
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q404.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Suppose $f'(x) = (x-3)(x-2)^2(x-1)$ and $f(2) = 0$. Sketch a graph of $y = f(x)$.

## Hint

Because $(x-2)^2$ never changes sign, $x = 2$ is a stationary point without an extremum. Determine the sign of $f'$ on each interval and integrate to get the values at $x = 1$ and $x = 3$.

## Solution

The zeros of $f'$ are $x = 1, 2, 3$, with the double factor at $x=2$. The sign pattern:
$$\begin{array}{c|ccccc} x & (-\infty,1) & (1,2) & (2,3) & (3,\infty) \\ \hline f'(x) & + & - & - & + \end{array}$$
So $f$ rises to a local maximum at $x=1$, falls through $x=2$ (where the tangent is horizontal but the graph keeps descending: an inflection with horizontal tangent), reaches a local minimum at $x=3$, and rises afterwards.

With $f(2) = 0$, $f(x) = \int_2^x (t-3)(t-2)^2(t-1)\,dt$:
$$f(1) = -\int_1^2 f'(t)\,dt = \frac{2}{15}, \qquad f(3) = \int_2^3 f'(t)\,dt = -\frac{2}{15}.$$

As $x \to \infty$, $f(x) \approx \int x^4\,dt \to +\infty$, and $f(x) \to -\infty$ as $x \to -\infty$.

Inflection points: $f''(x) = 2(x-2)(2x^2 - 8x + 7)$, with zeros $x = 2$ and $x = 2 \pm \frac{\sqrt{2}}{2}$.

Sketch: rising from far below on the left to the maximum $(1,\tfrac{2}{15})$, falling with a momentary flat spot at $(2,0)$, continuing down to the minimum $(3,-\tfrac{2}{15})$, then rising steeply.

$$\boxed{\text{local max } \left(1,\tfrac{2}{15}\right), \quad \text{stationary inflection } (2,0), \quad \text{local min } \left(3,-\tfrac{2}{15}\right)}$$
