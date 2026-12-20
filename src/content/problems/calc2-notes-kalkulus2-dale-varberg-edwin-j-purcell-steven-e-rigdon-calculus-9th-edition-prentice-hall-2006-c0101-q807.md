---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q807
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q807.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

A 20-foot ladder is leaning against a building. If the bottom of the ladder is sliding along the level pavement directly away from the building at 1 foot per second, how fast is the top of the ladder moving down when the foot of the ladder is 5 feet from the wall?

## Hint

The ladder, the wall, and the pavement form a right triangle whose hypotenuse is always 20 feet.

## Solution

Let $x$ be the distance from the foot of the ladder to the wall and $y$ the height of the top, both in feet. Then
$$x^2 + y^2 = 400.$$
Differentiating with respect to time,
$$2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0, \qquad \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}.$$
When $x = 5$, $y = \sqrt{400 - 25} = 5\sqrt{15}$, and $dx/dt = 1$:
$$\frac{dy}{dt} = -\frac{5}{5\sqrt{15}}(1) = -\frac{1}{\sqrt{15}} \approx -0.258.$$
The top of the ladder is moving down at $\dfrac{1}{\sqrt{15}}$ feet per second, about $0.258$ feet per second.
