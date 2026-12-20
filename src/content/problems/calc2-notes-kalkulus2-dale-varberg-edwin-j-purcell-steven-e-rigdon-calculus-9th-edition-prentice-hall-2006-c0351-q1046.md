---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1046
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1046.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

46. Find the area of the region bounded by $y = \cosh 2x$, $y = 0$, $x = -\ln 5$, and $x = \ln 5$.

## Hint

Integrate $\cosh 2x$ over $[-\ln 5, \ln 5]$; the integrand is even.

## Solution

$$A = \int_{-\ln 5}^{\ln 5}\cosh 2x\,dx = \left[\frac{\sinh 2x}{2}\right]_{-\ln 5}^{\ln 5} = \sinh(2\ln 5).$$
Since $\sinh(2\ln 5) = \frac{25 - 1/25}{2} = \frac{312}{25}$, we get $A = \frac{312}{25} = 12.48$.
