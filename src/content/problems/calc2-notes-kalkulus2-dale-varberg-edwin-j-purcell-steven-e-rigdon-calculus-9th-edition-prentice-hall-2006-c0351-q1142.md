---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1142
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1142.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

42. $\int \frac{5}{\sqrt{9 - 4x^2}}\,dx$

## Hint

Write $\sqrt{9 - 4x^2} = 3\sqrt{1 - (2x/3)^2}$ or use $\int \frac{du}{\sqrt{a^2 - u^2}} = \sin^{-1}\frac{u}{a}$ with $u = 2x$.

## Solution

With $u = 2x$, $du = 2dx$:
$$\int \frac{5}{\sqrt{9-4x^2}}dx = \frac{5}{2}\int \frac{du}{\sqrt{9-u^2}} = \frac{5}{2}\sin^{-1}\frac{2x}{3} + C.$$
