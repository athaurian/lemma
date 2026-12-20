---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q624
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q624.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

$s = t^3 - 6t^2$
In Problems 23-28, an object is moving along a horizontal coordinate line according to the formula $s = f(t)$, where $s$, the directed distance from the origin, is in feet and $t$ is in seconds. In each case, answer the following questions (see Examples 2 and 3).

(a) What are $v(t)$ and $a(t)$, the velocity and acceleration, at time $t$?
(b) When is the object moving to the right?
(c) When is it moving to the left?
(d) When is its acceleration negative?
(e) Draw a schematic diagram that shows the motion of the object.
## Hint

Differentiate $s$ once for velocity and twice for acceleration, then factor and read the signs for $t \ge 0$.

## Solution

$$v(t) = s'(t) = 3t^2 - 12t = 3t(t - 4), \qquad a(t) = s''(t) = 6t - 12 = 6(t - 2)$$

(a) $v(t) = 3t(t - 4)$ and $a(t) = 6(t - 2)$.

(b) $v(t) > 0$ for $t > 4$.

(c) $v(t) < 0$ for $0 < t < 4$ (at $t = 0$ the object is at rest).

(d) $a(t) < 0$ for $0 \le t < 2$.

(e) Starting from the origin, the object moves left and speeds up until $t = 2$, then keeps moving left but slows down, stopping at $t = 4$ at $s(4) = -32$. After that it moves right with increasing speed. Schematic: a horizontal line with an arrow to the left labeled $0 < t < 4$, a turning point at $s = -32$ labeled $t = 4$, and an arrow to the right labeled $t > 4$.
