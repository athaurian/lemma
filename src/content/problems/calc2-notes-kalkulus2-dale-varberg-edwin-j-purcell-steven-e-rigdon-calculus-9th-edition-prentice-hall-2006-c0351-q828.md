---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q828
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q828.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 25-34, find the antiderivative of each function and verify your result by differentiation.

$$\frac{6x+3}{x^{2}+x-5}$$

## Hint

The numerator is three times the derivative of the denominator.

## Solution

Since $\frac{d}{dx}(x^{2}+x-5) = 2x+1$ and $6x+3 = 3(2x+1)$:
$$\int\frac{6x+3}{x^{2}+x-5}\,dx = 3\ln|x^{2}+x-5| + C.$$
Check: $\frac{d}{dx}3\ln|x^{2}+x-5| = \frac{3(2x+1)}{x^{2}+x-5} = \frac{6x+3}{x^{2}+x-5}$.
