---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q028
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q028.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 27-32, find $dy/dx$. Note: You must distinguish among problems of the type $a^x$, $x^a$, and $x^x$ as in Examples 5-7.

28. $y = \sin^2 x + 2^{\sin x}$

## Hint

Use the chain rule on both terms. For the first term write $\sin^2 x = (\sin x)^2$.

## Solution

First term, a power with inner function $\sin x$:

$$D_x \sin^2 x = 2\sin x\cos x = \sin 2x.$$

Second term, an exponential $2^u$ with $u = \sin x$:

$$D_x 2^{\sin x} = 2^{\sin x}\ln 2 \cdot \cos x.$$

$$\frac{dy}{dx} = \sin 2x + 2^{\sin x}\cos x\ln 2.$$
