---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q260
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q260.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$h(y) = y^2 - \frac{1}{y}$$

## Hint

Combine $h'(y) = 2y + \frac{1}{y^2}$ over $y^2$ and solve $2y^3 + 1 = 0$.

## Solution

$$h'(y) = 2y + \frac{1}{y^2} = \frac{2y^3 + 1}{y^2}, \qquad h''(y) = 2 - \frac{2}{y^3}.$$

The domain is $y \ne 0$. The only critical point is where $2y^3 + 1 = 0$:

$$y = -\sqrt[3]{\frac{1}{2}} = -2^{-1/3}.$$

**(a) First Derivative Test.** The denominator $y^2$ is positive, so $h'$ has the sign of $2y^3 + 1$: negative for $y < -2^{-1/3}$ and positive for $y > -2^{-1/3}$ (away from 0). Hence local minimum.

**(b) Second Derivative Test.** At $y = -2^{-1/3}$, $y^3 = -\tfrac12$, so $h'' = 2 - \frac{2}{-1/2} = 2 + 4 = 6 > 0$: local minimum.

Value:

$$h(-2^{-1/3}) = 2^{-2/3} + 2^{1/3} = 3\cdot 2^{-2/3} = \frac{3}{\sqrt[3]{4}}.$$

(local minimum).
