---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q805
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q805.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

An airplane flying west at 300 miles per hour goes over the control tower at noon, and a second airplane at the same altitude, flying north at 400 miles per hour, goes over the tower an hour later. How fast is the distance between the airplanes changing at 2:00 p.m.? Hint: See Example 3.

## Hint

Write both positions as functions of the time $t$ in hours after noon, then differentiate $D^2 = x^2 + y^2$.

## Solution

Let $t$ be the number of hours after noon. The first airplane is $x = 300t$ miles west of the tower, and the second is $y = 400(t - 1)$ miles north of it for $t \ge 1$. The distance $D$ between them satisfies
$$D^2 = x^2 + y^2.$$
Differentiating,
$$2D\frac{dD}{dt} = 2x\frac{dx}{dt} + 2y\frac{dy}{dt}, \qquad \frac{dD}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{D}.$$
At 2:00 p.m. we have $t = 2$, which gives $x = 600$ and $y = 400$. Then $D = \sqrt{600^2 + 400^2} = 200\sqrt{13}$. With $dx/dt = 300$ and $dy/dt = 400$,
$$\frac{dD}{dt} = \frac{600(300) + 400(400)}{200\sqrt{13}} = \frac{340000}{200\sqrt{13}} = \frac{1700}{\sqrt{13}} \approx 471.5.$$
The distance is increasing at $\dfrac{1700}{\sqrt{13}}$ miles per hour, about $471.5$ miles per hour.
