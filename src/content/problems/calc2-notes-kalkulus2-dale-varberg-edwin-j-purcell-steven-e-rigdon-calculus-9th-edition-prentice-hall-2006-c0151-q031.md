---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q031
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q031.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

It can be shown that if $|d^2y/dx^2| \le M$ on a closed interval with $c$ and $c + \Delta x$ as end points, then

$$|\Delta y - dy| \le \frac{1}{2}M(\Delta x)^2.$$

Find, using differentials, the change in $y = 3x^2 - 2x + 11$ when $x$ increases from 2 to 2.001 and then give a bound for the error that you have made by using differentials.

## Hint

$dy = (6x - 2)\,dx$ at $x = 2$ with $dx = 0.001$. On the interval the second derivative is $6$, so $M = 6$.

## Solution

Here $x = 2$ and $dx = \Delta x = 0.001$. Since $\frac{dy}{dx} = 6x - 2$,

$$dy = (6(2) - 2)(0.001) = 10(0.001) = \boxed{0.01}.$$

The second derivative is $\frac{d^2y}{dx^2} = 6$, so on the interval we may take $M = 6$. The error bound is

$$|\Delta y - dy| \le \frac{1}{2}(6)(0.001)^2 = \boxed{3 \times 10^{-6}}.$$

Indeed $\Delta y = 0.010003$, so the bound is attained.
