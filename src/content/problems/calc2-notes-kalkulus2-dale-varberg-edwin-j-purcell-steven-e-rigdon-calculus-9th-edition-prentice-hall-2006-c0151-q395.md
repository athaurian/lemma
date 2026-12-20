---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q395
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Sketch the graph of a function $f$ that has the following properties:

(a) $f$ is everywhere continuous;
(b) $f(2) = -3$, $f(6) = 1$;
(c) $f'(2) = 0$, $f'(x) > 0$ for $x \ne 2$, $f'(6) = 3$;
(d) $f''(6) = 0$, $f''(x) > 0$ for $2 < x < 6$, $f''(x) < 0$ for $x > 6$.

## Hint

Read the sign information as instructions: $f' > 0$ everywhere except at $x=2$ makes $f$ increasing with a momentary flat spot at $(2,-3)$, and $f''$ changing sign at $x=6$ makes $(6,1)$ an inflection point with slope 3.

## Solution

- Since $f'(x) > 0$ for all $x \ne 2$ (and $f'(2) = 0$), $f$ is increasing everywhere, with a horizontal tangent only at $x = 2$. Passing through $(2,-3)$ flattens momentarily but keeps going up on both sides: $(2,-3)$ is a stationary point that is not an extremum.
- On $(2,6)$ we have $f'' > 0$: concave up, so the rise from $(2,-3)$ to $(6,1)$ steepens. At $x=6$ the slope is $f'(6) = 3$.
- For $x > 6$, $f'' < 0$: concave down, so the curve continues upward but bends over, its slope decreasing from 3.

Sketch: from the far left the curve rises (concave down, say), passes $(2,-3)$ with a horizontal tangent, then swings upward getting steeper to reach $(6,1)$ with slope 3, and beyond $x=6$ continues to rise while bending downward (approaching a horizontal direction). Since $f''$ changes from $+$ to $-$ at $x=6$, the point $(6,1)$ is an inflection point.

$$\boxed{\text{increasing everywhere, flat at } (2,-3), \text{ concave up on } (2,6), \text{ concave down for } x>6, \text{ inflection } (6,1) \text{ with slope } 3}$$
