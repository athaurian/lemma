---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1223
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1223.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

23. $\int_{\pi/6}^{\pi/2} x\csc^2 x\,dx$

## Hint

Take $u = x$, $dv = \csc^2x\,dx$.

## Solution

With $u = x$, $dv = \csc^2x\,dx$, $v = -\cot x$:
$$\int x\csc^2x\,dx = -x\cot x + \int \cot x\,dx = -x\cot x + \ln|\sin x|.$$
Evaluating from $\pi/6$ to $\pi/2$: at $\pi/2$ both terms vanish, and at $\pi/6$ the value is $-\frac{\pi\sqrt{3}}{6} - \ln 2$. So the integral equals $\frac{\pi\sqrt{3}}{6} + \ln 2$.
