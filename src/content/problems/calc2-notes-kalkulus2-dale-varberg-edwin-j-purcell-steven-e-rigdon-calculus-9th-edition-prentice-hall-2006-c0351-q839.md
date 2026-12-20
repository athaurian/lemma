---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q839
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q839.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

[C] Use Euler's Method with $h = 0.2$ to approximate the solution to the differential equation $y' = xy$ with initial condition $y(1) = 2$ over the interval $[1,2]$.

## Hint

$y_{n+1} = y_n + h\,x_n y_n$ with $x_0 = 1$, $y_0 = 2$, and five steps.

## Solution

Euler's method gives $y_{n+1} = y_n + h\,x_n y_n = y_n(1+0.2x_n)$ with $x_n = 1+0.2n$:

| $n$ | $x_n$ | $y_n$ |
| --- | --- | --- |
| 0 | 1.0 | 2 |
| 1 | 1.2 | 2.4 |
| 2 | 1.4 | 2.976 |
| 3 | 1.6 | 3.80928 |
| 4 | 1.8 | 5.0282496 |
| 5 | 2.0 | 6.838419456 |

So $y(2) \approx 6.838$. (The exact solution is $y = 2e^{(x^{2}-1)/2}$, giving $y(2) = 2e^{3/2} \approx 8.963$, so Euler underestimates here.)
