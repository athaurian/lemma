---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1229
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1229.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

29. $\int \frac{z^7}{(4 - z^4)^{5/2}}\,dz$

## Hint

Substitute $u = 4 - z^4$; then $z^7dz = z^4\cdot z^3dz = (4-u)\left(-\frac{du}{4}\right)$.

## Solution

Let $u = 4-z^4$, so $z^4 = 4-u$ and $z^3dz = -du/4$:
$$\int \frac{z^7}{(4-z^4)^{5/2}}dz = \frac{1}{4}\int (u-4)u^{-5/2}du = -\frac{1}{2}u^{-1/2} + \frac{2}{3}u^{-3/2} + C = \frac{3z^4 - 8}{6(4-z^4)^{3/2}} + C.$$
