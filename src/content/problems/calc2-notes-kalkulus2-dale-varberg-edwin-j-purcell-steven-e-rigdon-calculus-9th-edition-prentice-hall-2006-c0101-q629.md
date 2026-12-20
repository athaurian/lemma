---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q629
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q629.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

If $s = \dfrac{1}{3}t^4 - 5t^3 + 12t^2$, find the velocity of the moving object when its acceleration is zero.

## Hint

Differentiate $s$ twice, solve $a(t) = 0$, then evaluate $v$ at each resulting time.

## Solution

$$v(t) = \dfrac{4}{3}t^3 - 15t^2 + 24t, \qquad a(t) = 4t^2 - 30t + 24 = 2(2t^2 - 15t + 12)$$

Setting $a(t) = 0$:

$$2t^2 - 15t + 12 = 0 \quad\Rightarrow\quad t = \dfrac{15 \pm \sqrt{225 - 96}}{4} = \dfrac{15 \pm \sqrt{129}}{4}$$

Both times are positive: $t_1 = \dfrac{15 - \sqrt{129}}{4} \approx 0.911$ and $t_2 = \dfrac{15 + \sqrt{129}}{4} \approx 6.589$.

At any time where $a(t) = 0$ we have $4t^2 = 30t - 24$, so

$$v(t) = t\left(\dfrac{4}{3}t^2 - 15t + 24\right) = t(10t - 8 - 15t + 24) = t(16 - 5t)$$

Therefore

$$v(t_1) = \dfrac{-405 + 43\sqrt{129}}{8} \approx 10.42, \qquad v(t_2) = -\dfrac{405 + 43\sqrt{129}}{8} \approx -111.67$$
