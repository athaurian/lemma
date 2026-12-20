---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q514
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 60
question_label: '60'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q514.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

60. $\int_0^{\pi/2} \sin^2 x\cos x\, dx$

## Hint

Substitute $u = \sin x$.

## Solution

Let $u = \sin x$, $du = \cos x\, dx$. As $x$ runs from $0$ to $\frac{\pi}{2}$, $u$ runs from $0$ to $1$. Thus
$$\int_0^{\pi/2} \sin^2 x\cos x\, dx = \int_0^1 u^2\, du = \left[\frac{u^3}{3}\right]_0^1 = \frac{1}{3}.$$
