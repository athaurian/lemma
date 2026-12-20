---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q054
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q054.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

54. Draw the graphs of $y = x^3$ and $y = 3^x$ using the same axes and find all their intersection points.

## Hint

Set $x^3 = 3^x$ and take logarithms: $\dfrac{\ln x}{x} = \dfrac{\ln 3}{3}$. One solution is visible at $x = 3$; find the other numerically.

## Solution

Intersections satisfy $x^3 = 3^x$. For $x \le 0$, $x^3 \le 0 < 3^x$, so there are none. For $x > 0$, take logarithms:

$$3\ln x = x\ln 3 \iff \frac{\ln x}{x} = \frac{\ln 3}{3}.$$

The function $h(x) = \dfrac{\ln x}{x}$ increases on $(0,e)$ and decreases on $(e,\infty)$, so the level $h(3) = \dfrac{\ln 3}{3}$ is attained at most twice. One solution is plainly $x = 3$ (since $3^3 = 3^3$). The other lies on the increasing branch and is found numerically:

$$x \approx 2.478053, \qquad y = x^3 \approx 15.217.$$

So the graphs meet at approximately $(2.478053, 15.217)$ and at $(3, 27)$.
