---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1037
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1037.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

37. Find the area of the region bounded by $y = \cosh 2x$, $y = 0$, $x = 0$, and $x = \ln 3$.

## Hint

The area is $\int_0^{\ln 3} \cosh 2x\,dx$.

## Solution

$$A = \int_0^{\ln 3} \cosh 2x\,dx = \left[\frac{\sinh 2x}{2}\right]_0^{\ln 3} = \frac{\sinh(2\ln 3)}{2}.$$
Since $\sinh(2\ln 3) = \frac{9 - 1/9}{2} = \frac{40}{9}$, we get $A = \frac{20}{9} \approx 2.222$.
