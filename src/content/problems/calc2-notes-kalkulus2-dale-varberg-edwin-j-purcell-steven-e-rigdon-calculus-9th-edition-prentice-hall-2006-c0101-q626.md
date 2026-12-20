---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q626
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q626.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

$s = 2t^3 - 6t + 5$

In Problems 23-28, an object is moving along a horizontal coordinate line according to the formula $s = f(t)$, where $s$, the directed distance from the origin, is in feet and $t$ is in seconds. In each case, answer the following questions (see Examples 2 and 3).

(a) What are $v(t)$ and $a(t)$, the velocity and acceleration, at time $t$?
(b) When is the object moving to the right?
(c) When is it moving to the left?
(d) When is its acceleration negative?
(e) Draw a schematic diagram that shows the motion of the object.

## Hint

Differentiate $s$ once for velocity and twice for acceleration, then factor and read the signs for $t \ge 0$.

## Solution

$$v(t) = s'(t) = 6t^2 - 6 = 6(t - 1)(t + 1), \qquad a(t) = s''(t) = 12t$$

(a) $v(t) = 6(t - 1)(t + 1)$ and $a(t) = 12t$.

(b) $v(t) > 0$ for $t > 1$.

(c) $v(t) < 0$ for $0 \le t < 1$ (at $t = 0$ the object is at rest).

(d) $a(t) = 12t < 0$ only for $t < 0$, so for $t \ge 0$ the acceleration is never negative.

(e) The object starts at $s(0) = 5$ moving left and slows down, since the acceleration points right. It stops at $t = 1$ at $s(1) = 1$ and then moves right with increasing speed. Schematic: a horizontal line with a left arrow labeled $0 < t < 1$, a turning point at $s = 1$ labeled $t = 1$, and a right arrow labeled $t > 1$.
