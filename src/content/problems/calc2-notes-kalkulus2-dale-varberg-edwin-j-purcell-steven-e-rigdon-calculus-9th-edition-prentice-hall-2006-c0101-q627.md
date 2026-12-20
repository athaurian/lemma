---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q627
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q627.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

$s = t^2 + \dfrac{16}{t}, t > 0$

In Problems 23-28, an object is moving along a horizontal coordinate line according to the formula $s = f(t)$, where $s$, the directed distance from the origin, is in feet and $t$ is in seconds. In each case, answer the following questions (see Examples 2 and 3).

(a) What are $v(t)$ and $a(t)$, the velocity and acceleration, at time $t$?
(b) When is the object moving to the right?
(c) When is it moving to the left?
(d) When is its acceleration negative?
(e) Draw a schematic diagram that shows the motion of the object.

## Hint

Differentiate $s$ once for velocity and twice for acceleration, then factor and read the signs for $t > 0$.

## Solution

$$v(t) = s'(t) = 2t - \dfrac{16}{t^2} = \dfrac{2(t^3 - 8)}{t^2}, \qquad a(t) = s''(t) = 2 + \dfrac{32}{t^3}$$

(a) $v(t) = 2t - \dfrac{16}{t^2}$ and $a(t) = 2 + \dfrac{32}{t^3}$.

(b) $v(t) > 0$ when $t^3 > 8$, that is, for $t > 2$.

(c) $v(t) < 0$ for $0 < t < 2$.

(d) $a(t) = 2 + \dfrac{32}{t^3} > 0$ for every $t > 0$, so the acceleration is never negative.

(e) The object moves left until $t = 2$ and right afterward, with $s(2) = 12$ the minimum position. The acceleration is always positive, so the object speeds up as it moves away from $t = 2$ in either direction. Schematic: a horizontal line with a left arrow labeled $0 < t < 2$, a turning point at $s = 12$ labeled $t = 2$, and a right arrow labeled $t > 2$.
