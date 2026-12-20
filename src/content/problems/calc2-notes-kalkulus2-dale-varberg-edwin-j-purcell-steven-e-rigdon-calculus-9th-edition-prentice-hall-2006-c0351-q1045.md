---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1045
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1045.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

45. $\int x \coth x^2 \ln(\sinh x^2)\,dx$

## Hint

Substitute $u = \ln(\sinh x^2)$; then $du = 2x\coth x^2\,dx$.

## Solution

Let $u = \ln(\sinh x^2)$. Then $du = \frac{\cosh x^2}{\sinh x^2}\cdot 2x\,dx = 2x\coth x^2\,dx$, so
$$\int x\coth x^2\ln(\sinh x^2)\,dx = \frac{1}{2}\int u\,du = \frac{1}{4}\ln^2(\sinh x^2) + C.$$
