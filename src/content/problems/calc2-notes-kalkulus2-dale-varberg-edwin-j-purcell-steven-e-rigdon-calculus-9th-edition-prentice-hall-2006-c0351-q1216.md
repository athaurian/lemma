---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1216
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1216.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

16. $\int_2^3 \frac{\ln 2x^5}{x^2}\,dx$

## Hint

Split $\ln 2x^5 = \ln 2 + 5\ln x$ and use the antiderivative of Problem 15.

## Solution

Using $\int \frac{\ln x}{x^2}dx = -\frac{\ln x + 1}{x}$,
$$\int \frac{\ln 2x^5}{x^2}dx = -\frac{\ln 2}{x} - 5\frac{\ln x + 1}{x} = -\frac{\ln 2 + 5\ln x + 5}{x}.$$
Hence the definite integral equals
$$-\frac{\ln 2 + 5\ln 3 + 5}{3} + \frac{6\ln 2 + 5}{2}.$$
