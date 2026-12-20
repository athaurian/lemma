---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q623
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q623.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

$s = 12t - 2t^2$
In Problems 23-28, an object is moving along a horizontal coordinate line according to the formula $s = f(t)$, where $s$, the directed distance from the origin, is in feet and $t$ is in seconds. In each case, answer the following questions (see Examples 2 and 3).

(a) What are $v(t)$ and $a(t)$, the velocity and acceleration, at time $t$?
(b) When is the object moving to the right?
(c) When is it moving to the left?
(d) When is its acceleration negative?
(e) Draw a schematic diagram that shows the motion of the object.
## Hint

Differentiate $s$ once for velocity and twice for acceleration, then read the signs of $v$ and $a$ for $t \ge 0$.

## Solution

$$v(t) = s'(t) = 12 - 4t, \qquad a(t) = s''(t) = -4$$

(a) $v(t) = 12 - 4t$ and $a(t) = -4$.

(b) $v(t) > 0$ when $12 - 4t > 0$, that is, for $0 \le t < 3$.

(c) $v(t) < 0$ when $t > 3$.

(d) $a(t) = -4 < 0$ for every $t$, so the acceleration is always negative.

(e) The object starts at the origin moving right and slows down, since the acceleration points left. It stops at $t = 3$ at $s(3) = 18$ and then moves left with increasing speed. Schematic: a horizontal line with an arrow to the right labeled $0 \le t < 3$, a turning point at $s = 18$ labeled $t = 3$, and an arrow to the left labeled $t > 3$.
