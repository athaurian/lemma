---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q132
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q132.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

A 13-foot ladder is leaning against a vertical wall. If the bottom of the ladder is being pulled away from the wall at a constant rate of 2 feet per second, how fast is the top end of the ladder moving down the wall when it is 5 feet above the ground?

## Hint

Let $x$ be the distance of the foot from the wall and $y$ the height of the top. Then $x^2+y^2=13^2$. Differentiate with respect to $t$ and use $dx/dt=2$, $y=5$.

## Solution

Let $x$ be the distance from the wall to the foot of the ladder and $y$ the height of the top:

$$x^2+y^2=13^2=169 .$$

Differentiating with respect to $t$:

$$2x\frac{dx}{dt}+2y\frac{dy}{dt}=0\ \Longrightarrow\ \frac{dy}{dt}=-\frac{x}{y}\,\frac{dx}{dt}.$$

When $y=5$: $x=\sqrt{169-25}=12$. With $\dfrac{dx}{dt}=2$:

$$\frac{dy}{dt}=-\frac{12}{5}\cdot 2=-\frac{24}{5}=-4.8\ \text{feet per second}.$$

So the top of the ladder is sliding down at

$$\boxed{\frac{24}{5}=4.8\ \text{feet per second}}.$$
