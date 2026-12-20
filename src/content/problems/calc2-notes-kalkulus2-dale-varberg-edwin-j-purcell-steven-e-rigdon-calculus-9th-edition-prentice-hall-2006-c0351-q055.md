---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q055
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q055.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

55. Evaluate $\int_0^{4\pi} x^{\sin x}\,dx$.

## Hint

$x^{\sin x}$ has no elementary antiderivative. Use a CAS or numerical quadrature (the integrand is continuous, with value $1$ at $x = 0$ as a limit).

## Solution

Write $x^{\sin x} = e^{\sin x\,\ln x}$. No elementary antiderivative exists, so the definite integral is evaluated numerically. The integrand is continuous on $[0, 4\pi]$: at $x = 0$ we use the limit value $1$, and it is positive everywhere.

Using a CAS (or adaptive quadrature) with high precision:

$$\int_0^{4\pi} x^{\sin x}\,dx \approx 20.225858.$$

A midpoint Riemann sum with a fine partition agrees with this value to many decimals, which confirms the numerical evaluation.
