---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q424
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q424.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

A Ferris wheel of radius 20 feet is rotating counterclockwise with an angular velocity of 1 radian per second. One seat on the rim is at $(20, 0)$ at time $t = 0$.

(a) What are its coordinates at $t = \pi/6$?

(b) How fast is it rising (vertically) at $t = \pi/6$?

(c) How fast is it rising when it is rising at the fastest rate?

## Hint

With the center at the origin, the seat is at $(20\cos t, 20\sin t)$, so its vertical velocity is $20\cos t$.

## Solution

The radius is 20 and the angular velocity is 1 radian per second, so the seat is at
$$(x, y) = (20\cos t, 20\sin t).$$

(a) At $t = \pi/6$:
$$(x, y) = \left(20\cdot\frac{\sqrt{3}}{2}, 20\cdot\frac{1}{2}\right) = (10\sqrt{3}, 10) \approx (17.3, 10).$$

(b) The vertical velocity is
$$y' = 20\cos t,$$
so at $t = \pi/6$ the seat rises at $20\cdot\dfrac{\sqrt{3}}{2} = 10\sqrt{3} \approx 17.3$ feet per second.

(c) The rate of rise $20\cos t$ is largest when $\cos t = 1$, which gives 20 feet per second. This happens at $t = 2k\pi$ for integers $k$, when the seat is level with the center on the right side of the wheel.
