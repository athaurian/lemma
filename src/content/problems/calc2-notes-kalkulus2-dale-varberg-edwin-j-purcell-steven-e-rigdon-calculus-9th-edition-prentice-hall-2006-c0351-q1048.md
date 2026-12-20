---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1048
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1048.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

48. Find the area of the region bounded by $y = \tanh x$, $y = 0$, $x = -8$, and $x = 8$.

## Hint

Integrate $\tanh x$ and use $\int \tanh x\,dx = \ln(\cosh x)$.

## Solution

The region is symmetric about the origin, and $\tanh x < 0$ on $[-8,0]$, so the area is
$$A = 2\int_0^8 \tanh x\,dx = 2\left[\ln(\cosh x)\right]_0^8 = 2\ln(\cosh 8).$$
Since $\cosh 8 = \frac{e^8 + e^{-8}}{2}$, $A = 2\ln\left(\frac{e^8 + e^{-8}}{2}\right) \approx 14.6138$.
