---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q922
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Review and Preview Problems (Chapter 7)'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch7-preview
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q922.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 391 / book p. 382)
has_diagram: false
---
## Problem

Solve for $a$ in the equation

$$\int_{0}^{a} e^{-x} \, dx = \frac{1}{2}.$$

## Hint

Evaluate the definite integral, then solve the resulting exponential equation.

## Solution

Since $\int e^{-x}\,dx = -e^{-x}$,

$$\int_{0}^{a} e^{-x}\,dx = \left[-e^{-x}\right]_{0}^{a} = 1 - e^{-a}.$$

Setting this equal to $\frac{1}{2}$ gives $e^{-a} = \frac{1}{2}$, so $-a = \ln\frac{1}{2} = -\ln 2$ and

$$a = \ln 2.$$
