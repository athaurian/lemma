---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q009
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-review
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q009.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 101 / book p. 92)"
has_diagram: false
---

## Problem

A wheel centered at the origin and of radius 10 centimeters is rotating counterclockwise at a rate of 4 revolutions per second. A point $P$ on the rim of the wheel is at position $(10, 0)$ at time $t = 0$.

(a) What are the coordinates of $P$ at times $t = 1, 2, 3$?

(b) At what time does the point $P$ first return to the starting position $(10, 0)$?

## Hint

Four revolutions per second is an angular speed of $4 \cdot 2\pi = 8\pi$ radians per second, and the point moves on the circle $x^2 + y^2 = 100$.

## Solution

The angular speed is $\omega = 4 \cdot 2\pi = 8\pi$ radians per second. Since $P$ starts at $(10, 0)$, its position at time $t$ is

$$P(t) = (10\cos(8\pi t),\ 10\sin(8\pi t)).$$

(a) At $t = 1$ the angle is $8\pi$, at $t = 2$ it is $16\pi$, and at $t = 3$ it is $24\pi$. Each angle equals $2\pi k$ for an integer $k$. Therefore

$$P(1) = P(2) = P(3) = (10, 0).$$

(b) $P$ returns to $(10, 0)$ whenever $8\pi t = 2\pi k$ for an integer $k$, that is, at $t = k/4$. The first positive such time is $t = 1/4$ second, one quarter of a second after the start.
