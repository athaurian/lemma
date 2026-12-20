---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q024
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q024.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 17-26, find the indicated derivative or integral.

24. $\int 10^{5x-1}\,dx$

## Hint

Substitute $u = 5x - 1$, or recall $\int a^{kx}\,dx = a^{kx}/(k\ln a)$.

## Solution

Let $u = 5x - 1$, $du = 5\,dx$, so $dx = \frac{1}{5}du$. Then

$$\int 10^{5x-1}\,dx = \frac{1}{5}\int 10^u\,du = \frac{10^u}{5\ln 10} + C = \frac{10^{5x-1}}{5\ln 10} + C.$$
