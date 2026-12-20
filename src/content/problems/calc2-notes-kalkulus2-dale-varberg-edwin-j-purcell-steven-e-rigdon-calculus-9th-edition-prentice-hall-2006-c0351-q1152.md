---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1152
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1152.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

52. \int \frac{3 - x}{\sqrt{16 + 6x - x^2}}\,dx

## Hint

Write $3 - x = -(x - 3)$ and $16 + 6x - x^2 = 25 - (x-3)^2$; the numerator matches the derivative of the inside of the square root.

## Solution

Let $u = 25 - (x-3)^2$, $du = -2(x-3)dx = 2(3-x)dx$:
$$\int \frac{3-x}{\sqrt{16+6x-x^2}}dx = \sqrt{25 - (x-3)^2} + C = \sqrt{16 + 6x - x^2} + C.$$
