---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1041
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1041.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

41. $\int \frac{\sinh(2z^{1/4})}{\sqrt[4]{z^3}}\,dz$

## Hint

Substitute $u = 2z^{1/4}$; then $du = \frac{1}{2}z^{-3/4}dz$.

## Solution

Let $u = 2z^{1/4}$. Then $du = \frac{2}{4}z^{-3/4}\,dz = \frac{1}{2}z^{-3/4}\,dz$, and $\sqrt[4]{z^3} = z^{3/4}$.
$$\int \frac{\sinh(2z^{1/4})}{z^{3/4}}\,dz = 2\int \sinh u\,du = 2\cosh(2z^{1/4}) + C.$$
