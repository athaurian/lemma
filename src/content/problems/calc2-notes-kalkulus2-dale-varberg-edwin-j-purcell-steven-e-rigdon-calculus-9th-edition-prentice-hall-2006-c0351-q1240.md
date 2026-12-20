---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1240
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1240.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

40. $\int \ln^2 x^{20}\,dx$

## Hint

Simplify $\ln^2(x^{20}) = (20\ln x)^2 = 400\ln^2x$ and use Problem 39.

## Solution

Since $\ln^2(x^{20}) = 400\ln^2x$,
$$\int \ln^2 x^{20}dx = 400\int \ln^2x\,dx = 400\left(x\ln^2x - 2x\ln x + 2x\right) + C.$$
