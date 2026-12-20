---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q569
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 69
question_label: '69'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q569.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

A wheel centered at the origin and of radius 10 centimeters is rotating counterclockwise at a rate of 4 revolutions per second. A point $P$ on the rim is at $(10, 0)$ at $t = 0$.

(a) What are the coordinates of $P$ at time $t$ seconds?

(b) At what rate is $P$ rising (or falling) at time $t = 1$?

## Hint

Four revolutions per second is an angular speed of $8\pi$ radians per second, and $P$ starts on the positive x-axis. "Rising" means the rate of change of the y-coordinate.

## Solution

(a) The angle swept after $t$ seconds is $\theta = 4 \cdot 2\pi t = 8\pi t$ radians. Starting from $(10, 0)$, the point is

$$P(t) = (10\cos 8\pi t, 10\sin 8\pi t).$$

(b) The height of $P$ is $y = 10\sin 8\pi t$, so

$$\frac{dy}{dt} = 10 \cdot 8\pi \cos 8\pi t = 80\pi\cos 8\pi t.$$

At $t = 1$: $\cos 8\pi = 1$, hence

$$\frac{dy}{dt} = 80\pi \approx 251.3 \text{ cm/s}.$$

The value is positive, so $P$ is rising at about $251.3$ centimeters per second.
