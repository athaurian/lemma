---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q819
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q819.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

A long, level highway bridge passes over a railroad track that is 100 feet below it and at right angles to it. If an automobile traveling 45 miles per hour (66 feet per second) is directly above a train engine going 60 miles per hour (88 feet per second), how fast will they be separating 10 seconds later?

## Hint

The square of the distance between them is the sum of the two horizontal separations squared plus the constant $100^2$.

## Solution

Let $t$ be the number of seconds after the automobile is directly above the engine. The automobile has moved $x = 66t$ feet along the bridge and the train has moved $y = 88t$ feet along the track, in perpendicular directions. The vertical separation is always 100 feet, so
$$D^2 = x^2 + y^2 + 100^2.$$
Differentiating with respect to time,
$$2D\frac{dD}{dt} = 2x\frac{dx}{dt} + 2y\frac{dy}{dt}, \qquad \frac{dD}{dt} = \frac{x(66) + y(88)}{D}.$$
At $t = 10$ seconds, $x = 660$ and $y = 880$, so
$$D = \sqrt{660^2 + 880^2 + 100^2} = \sqrt{1220000} = 100\sqrt{122}.$$
Then
$$\frac{dD}{dt} = \frac{660(66) + 880(88)}{100\sqrt{122}} = \frac{43560 + 77440}{100\sqrt{122}} = \frac{121000}{100\sqrt{122}} = \frac{1210}{\sqrt{122}} \approx 109.5.$$
They are separating at $\dfrac{1210}{\sqrt{122}}$ feet per second, about $109.5$ feet per second.
