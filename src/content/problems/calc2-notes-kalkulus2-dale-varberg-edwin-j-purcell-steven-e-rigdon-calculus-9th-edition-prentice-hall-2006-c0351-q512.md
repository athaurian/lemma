---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q512
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 58
question_label: '58'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q512.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

58. $\int \tan x\, dx = \int \frac{\sin x}{\cos x}\, dx$

## Hint

Substitute $u = \cos x$, so that $du = -\sin x\, dx$.

## Solution

Write $\tan x = \frac{\sin x}{\cos x}$ and let $u = \cos x$, $du = -\sin x\, dx$. Then
$$\int \tan x\, dx = \int \frac{\sin x}{\cos x}\, dx = -\int \frac{du}{u} = -\ln|u| + C = -\ln|\cos x| + C.$$
Since $-\ln|\cos x| = \ln|\sec x|$, this is also written
$$\int \tan x\, dx = \ln|\sec x| + C.$$
