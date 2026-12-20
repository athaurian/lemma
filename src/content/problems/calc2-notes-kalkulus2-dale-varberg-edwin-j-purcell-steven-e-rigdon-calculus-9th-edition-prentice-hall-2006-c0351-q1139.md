---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1139
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1139.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

39. $\int \frac{y}{\sqrt{16 - 9y^4}}\,dy$

## Hint

Substitute $u = y^2$, $du = 2y\,dy$, then use $\int \frac{du}{\sqrt{a^2 - u^2}} = \sin^{-1}\frac{u}{a}$.

## Solution

Let $u = y^2$, $du = 2y\,dy$:
$$\int \frac{y}{\sqrt{16-9y^4}}dy = \frac{1}{2}\int \frac{du}{\sqrt{16-9u^2}} = \frac{1}{2}\cdot\frac{1}{3}\sin^{-1}\frac{3u}{4} = \frac{1}{6}\sin^{-1}\frac{3y^2}{4} + C.$$
