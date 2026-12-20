---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q398
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 32
question_label: '32'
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
(b) $f(-4) = -3$, $f(0) = 0$, $f(3) = 2$;
(c) $f'(-4) = 0$, $f'(3) = 0$, $f'(x) > 0$ for $x < -4$, $f'(x) > 0$ for $-4 < x < 3$, $f'(x) < 0$ for $x > 3$;
(d) $f''(-4) = 0$, $f''(0) = 0$, $f''(x) < 0$ for $x < -4$, $f''(x) > 0$ for $-4 < x < 0$, $f''(x) < 0$ for $x > 0$.

## Hint

Translate each sign condition: $f'$ tells where the graph rises or falls, $f''$ tells which way it bends. The marked points where a derivative vanishes are the places to put stationary points or inflections.

## Solution

- (c) gives $f' > 0$ on $(-\infty,3)$ except at $x=-4$ where it is 0, and $f' < 0$ for $x > 3$. So $f$ increases up to $x=3$ and then decreases: $f(3) = 2$ is a local maximum, and $(-4,-3)$ is a stationary point where the graph flattens without turning.
- (d) gives: concave down on $(-\infty,-4)$, concave up on $(-4,0)$, concave down on $(0,\infty)$. So $(-4,-3)$ and $(0,0)$ are inflection points, with $f''$ changing sign at each.
- Combining: to the left of $-4$ the graph rises with decreasing steepness (concave down), flattens at $(-4,-3)$; then it rises increasingly steeply (concave up) through the inflection $(0,0)$; then it keeps rising but bends over (concave down) to reach the maximum $(3,2)$; beyond $3$ it falls, still concave down.

Sketch: an increasing S-curve with a horizontal tangent at $(-4,-3)$, an inflection at the origin, a peak at $(3,2)$, and a decreasing concave-down tail for $x>3$.

$$\boxed{\text{stationary inflection } (-4,-3), \text{ inflection } (0,0), \text{ local max } (3,2), \text{ concave up only on } (-4,0)}$$
