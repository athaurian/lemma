---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1221
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1221.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

21. $\int \arctan(1/t)\,dt$

## Hint

Take $u = \arctan(1/t)$, $dv = dt$.

## Solution

With $u = \arctan(1/t)$, $dv = dt$, $du = -\frac{dt}{1+t^2}$, $v = t$:
$$\int \arctan(1/t)dt = t\arctan(1/t) + \int \frac{t}{1+t^2}dt = t\arctan(1/t) + \frac{1}{2}\ln(1+t^2) + C.$$
