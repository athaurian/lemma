---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q523
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 69
question_label: '69'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q523.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

69. $\int \frac{1}{x^2-6x+13}\, dx$

## Hint

Complete the square: $x^2-6x+13 = (x-3)^2+4$.

## Solution

Complete the square:
$$x^2-6x+13 = (x^2-6x+9)+4 = (x-3)^2+4.$$
With $u = x-3$, $du = dx$,
$$\int \frac{dx}{x^2-6x+13} = \int \frac{du}{u^2+4} = \frac{1}{2}\tan^{-1}\left(\frac{u}{2}\right) + C = \frac{1}{2}\tan^{-1}\left(\frac{x-3}{2}\right) + C.$$
