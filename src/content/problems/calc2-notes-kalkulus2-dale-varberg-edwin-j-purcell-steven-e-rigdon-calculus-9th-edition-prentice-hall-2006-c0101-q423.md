---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q423
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q423.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

A Ferris wheel of radius 30 feet is rotating counterclockwise with an angular velocity of 2 radians per second. How fast is a seat on the rim rising (in the vertical direction) when it is 15 feet above the horizontal line through the center of the wheel? Hint: Use the result of Problem 21.

## Hint

Measure the angle from the horizontal line through the center. The height of the seat is then $y = 30\sin 2t$ and its vertical velocity is $30\,D_t \sin 2t$.

## Solution

Take the center of the wheel at the origin. After $t$ seconds the seat has turned through $2t$ radians, so its height above the horizontal line through the center is
$$y = 30\sin 2t.$$

By Problem 21, $D_t \sin 2t = 2\cos 2t$, so the vertical velocity is
$$v = D_t y = 30\cdot 2\cos 2t = 60\cos 2t \quad \text{feet per second}.$$

When the seat is 15 feet above the center line, $30\sin 2t = 15$, that is $\sin 2t = 1/2$. While the seat is rising, $\cos 2t = \sqrt{3}/2$, so
$$v = 60\cdot\frac{\sqrt{3}}{2} = 30\sqrt{3} \approx 52.0 \text{ feet per second}.$$

On the descending side of the wheel, at the same height, the velocity is $-30\sqrt{3}$ feet per second.
