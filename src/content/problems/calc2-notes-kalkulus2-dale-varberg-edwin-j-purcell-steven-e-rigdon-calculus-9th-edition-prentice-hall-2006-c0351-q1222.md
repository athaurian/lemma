---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1222
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1222.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

22. $\int t^5\ln(t^7)\,dt$

## Hint

Use $\ln(t^7) = 7\ln t$ and take $u = \ln t$, $dv = t^5dt$.

## Solution

Since $\ln(t^7) = 7\ln t$,
$$\int t^5\ln(t^7)dt = 7\int t^5\ln t\,dt = 7\left(\frac{t^6}{6}\ln t - \frac{t^6}{36}\right) + C = \frac{t^6}{6}\ln(t^7) - \frac{7t^6}{36} + C.$$
