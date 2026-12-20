---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q430
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q430.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

At time $t$ seconds, the center of a bobbing cork is $3\sin 2t$ centimeters above (or below) water level. What is the velocity of the cork at $t = 0, \pi/2, \pi$?

## Hint

Velocity is the derivative of position, so differentiate $s(t) = 3\sin 2t$.

## Solution

With $s(t) = 3\sin 2t$,
$$v(t) = s'(t) = 6\cos 2t \quad \text{centimeters per second}.$$

$$v(0) = 6\cos 0 = 6, \qquad v(\pi/2) = 6\cos\pi = -6, \qquad v(\pi) = 6\cos 2\pi = 6.$$

So the cork moves upward at 6 cm/s at $t = 0$, downward at 6 cm/s at $t = \pi/2$, and upward at 6 cm/s at $t = \pi$.
