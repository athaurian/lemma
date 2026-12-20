---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1060
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 60
question_label: '60'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1060.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

60. Find the equation of the Gateway Arch in St. Louis, Missouri, given that it is an inverted catenary (see Problem 54). Assume that it stands on the $x$-axis, that it is symmetric with respect to the $y$-axis, and that it is 630 feet wide at the base and 630 feet high at the center.

## Hint

Write $y = b - a\cosh(x/a)$. The base points are $(\pm 315, 0)$ and the top is $(0, 630)$.

## Solution

Let $y = b - a\cosh(x/a)$. From $y(315) = 0$,
$$b = a\cosh\frac{315}{a},$$
and from $y(0) = 630$,
$$b - a = 630.$$
Eliminating $b$ gives $a\left(\cosh\frac{315}{a} - 1\right) = 630$. Solving numerically gives $a \approx 127.7$ and $b \approx 757.7$, so
$$y \approx 757.7 - 127.7\cosh\frac{x}{127.7}, \qquad -315 \le x \le 315.$$
