---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q026
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q026.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 17-26, find the indicated derivative or integral.

26. $\int_0^1 (10^{3x} + 10^{-3x})\,dx$

## Hint

Integrate each term with $\int a^{kx}\,dx = a^{kx}/(k \ln a)$.

## Solution

$$\int_0^1 (10^{3x} + 10^{-3x})\,dx = \left[\frac{10^{3x}}{3\ln 10} - \frac{10^{-3x}}{3\ln 10}\right]_0^1.$$

At $x = 1$ the bracket is $\dfrac{10^3 - 10^{-3}}{3\ln 10}$, and at $x = 0$ it is $\dfrac{1 - 1}{3\ln 10} = 0$. Therefore

$$\int_0^1 (10^{3x} + 10^{-3x})\,dx = \frac{1000 - 0.001}{3\ln 10} = \frac{999999}{3000\ln 10} \approx 144.764683.$$
