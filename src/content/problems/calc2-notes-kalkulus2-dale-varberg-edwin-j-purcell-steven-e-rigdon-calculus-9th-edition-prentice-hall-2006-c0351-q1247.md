---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1247
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1247.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

47. $\int (\ln x)^3\,dx \text{ Hint: Use Problem 39.}$

## Hint

With $u = \ln^3x$, $dv = dx$, reduce to $\int \ln^2x\,dx$, which is Problem 39.

## Solution

With $u = \ln^3x$, $dv = dx$:
$$\int \ln^3x\,dx = x\ln^3x - 3\int \ln^2x\,dx = x\ln^3x - 3(x\ln^2x - 2x\ln x + 2x) + C = x\left(\ln^3x - 3\ln^2x + 6\ln x - 6\right) + C.$$
