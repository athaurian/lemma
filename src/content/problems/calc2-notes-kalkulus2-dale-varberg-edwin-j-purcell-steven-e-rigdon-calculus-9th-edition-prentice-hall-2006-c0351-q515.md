---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q515
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q515.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

61. $\int_0^{\sqrt{2}/2} \frac{1}{\sqrt{1-x^2}}\, dx$

## Hint

The antiderivative is $\sin^{-1}x$.

## Solution

The integrand is the derivative of $\sin^{-1}x$, so
$$\int_0^{\sqrt{2}/2} \frac{dx}{\sqrt{1-x^2}} = \Big[\sin^{-1}x\Big]_0^{\sqrt{2}/2} = \sin^{-1}\left(\frac{\sqrt{2}}{2}\right) - \sin^{-1}0 = \frac{\pi}{4} - 0 = \frac{\pi}{4}.$$
