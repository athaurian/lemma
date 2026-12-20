---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q826
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q826.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 25-34, find the antiderivative of each function and verify your result by differentiation.

$$6\cot 3x$$

## Hint

Substitute $u = sin 3x$, since $\cot 3x = \frac{\cos 3x}{\sin 3x}$.

## Solution

With $u = \sin 3x$, $du = 3\cos 3x\,dx$:
$$\int 6\cot3x\,dx = 6\int\frac{\cos3x}{\sin3x}\,dx = \frac{6}{3}\ln|\sin3x| + C = 2\ln|\sin3x| + C.$$
Check: $\frac{d}{dx}2\ln|\sin3x| = 2\cdot\frac{3\cos3x}{\sin3x} = 6\cot3x$.
