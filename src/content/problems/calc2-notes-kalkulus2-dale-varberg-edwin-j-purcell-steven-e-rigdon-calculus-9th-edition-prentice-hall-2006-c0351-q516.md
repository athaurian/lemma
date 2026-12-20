---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q516
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 62
question_label: '62'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q516.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

62. $\int_{\sqrt{2}}^{2} \frac{dx}{x\sqrt{x^2-1}}$

## Hint

The antiderivative is $\sec^{-1}x$.

## Solution

For $x > 1$ the integrand is the derivative of $\sec^{-1}x$, so
$$\int_{\sqrt{2}}^{2} \frac{dx}{x\sqrt{x^2-1}} = \Big[\sec^{-1}x\Big]_{\sqrt{2}}^{2} = \sec^{-1}2 - \sec^{-1}\sqrt{2} = \frac{\pi}{3} - \frac{\pi}{4} = \frac{\pi}{12}.$$
