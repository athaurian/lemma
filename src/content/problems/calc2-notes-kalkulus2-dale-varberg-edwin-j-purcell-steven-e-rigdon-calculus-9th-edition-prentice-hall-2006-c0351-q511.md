---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q511
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q511.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

57. $\int \sin 2x\cos 2x\, dx$

## Hint

Use $\sin 2x\cos 2x = \frac{1}{2}\sin 4x$, or substitute $u = \sin 2x$.

## Solution

Since $\sin 2x\cos 2x = \frac{1}{2}\sin 4x$,
$$\int \sin 2x\cos 2x\, dx = \frac{1}{2}\int \sin 4x\, dx = \frac{1}{2}\left(-\frac{1}{4}\cos 4x\right) + C = -\frac{1}{8}\cos 4x + C.$$
Equivalently, with $u = \sin 2x$, $du = 2\cos 2x\,dx$, the integral is $\frac{1}{2}\int u\, du = \frac{1}{4}\sin^2 2x + C$, which differs from $-\frac{1}{8}\cos 4x$ by a constant.
