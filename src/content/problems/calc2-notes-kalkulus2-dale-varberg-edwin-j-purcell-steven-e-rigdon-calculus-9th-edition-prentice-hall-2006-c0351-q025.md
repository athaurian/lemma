---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q025
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q025.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 17-26, find the indicated derivative or integral.

25. $\int_1^4 \frac{5^{\sqrt{x}}}{\sqrt{x}}\,dx$

## Hint

Substitute $u = \sqrt{x}$, so $du = \dfrac{dx}{2\sqrt{x}}$.

## Solution

Let $u = \sqrt{x}$, $du = \dfrac{dx}{2\sqrt{x}}$, so $\dfrac{dx}{\sqrt{x}} = 2\,du$. When $x = 1$, $u = 1$; when $x = 4$, $u = 2$. Hence

$$\int_1^4 \frac{5^{\sqrt{x}}}{\sqrt{x}}\,dx = 2\int_1^2 5^u\,du = 2\left[\frac{5^u}{\ln 5}\right]_1^2 = \frac{2(25 - 5)}{\ln 5} = \frac{40}{\ln 5} \approx 24.853397.$$
