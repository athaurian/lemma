---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q397
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 31
question_label: '31'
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
(b) $f(-3) = 1$;
(c) $f'(x) < 0$ for $x < -3$, $f'(x) > 0$ for $x > -3$, $f''(x) < 0$ for $x \ne -3$.

## Hint

$f'$ changing from negative to positive at $x = -3$ makes $(-3,1)$ a minimum. But $f'' < 0$ on both sides means the graph is concave down all around, so the minimum must be a sharp corner.

## Solution

- $f' < 0$ on $(-\infty,-3)$ and $f' > 0$ on $(-3,\infty)$: $f$ decreases, then increases, so $f(-3) = 1$ is a local (and here global) minimum.
- $f'' < 0$ for $x \ne -3$: concave down on both sides of $x = -3$. On the left, coming down toward the minimum, the curve is concave down, so it steepens as it approaches. On the right, leaving the minimum, concave down means it rises ever more slowly.
- Since $f'$ jumps from negative values to positive values at $x = -3$ (if $f'$ were continuous it would have to pass through increasing values, contradicting $f'' < 0$ nearby), the graph has a corner at $(-3,1)$: a sharp V-shaped vertex.

Sketch: from the left, the curve descends steeply to the sharp point $(-3,1)$ (concave down all the way), then turns and rises, bending progressively flatter (still concave down) as $x$ increases.

$$\boxed{\text{sharp minimum } (-3,1), \text{ concave down on } (-\infty,-3) \text{ and } (-3,\infty)}$$
