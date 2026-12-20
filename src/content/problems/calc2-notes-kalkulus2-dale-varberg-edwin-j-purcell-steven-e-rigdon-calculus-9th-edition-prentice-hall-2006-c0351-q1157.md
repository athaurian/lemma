---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1157
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1157.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

57. Evaluate $\int_0^{2\pi} \frac{x|\sin x|}{1 + \cos^2 x}\,dx$. Hint: Make the substitution $u = x - \pi$ in the definite integral and then use symmetry properties.

## Hint

After $u = x - \pi$ the integral splits into an odd part, which vanishes, and $\pi\int_{-\pi}^{\pi}\frac{|\sin u|}{1+\cos^2 u}du$, which is twice an integral over $[0,\pi]$.

## Solution

With $u = x - \pi$ (so $x = u + \pi$), $|\sin x| = |\sin u|$ and $\cos^2x = \cos^2u$, hence
$$\int_0^{2\pi} \frac{x|\sin x|}{1+\cos^2 x}dx = \int_{-\pi}^{\pi}\frac{(u+\pi)|\sin u|}{1+\cos^2u}du.$$
The term with $u$ is odd, so it integrates to $0$, and
$$\pi\int_{-\pi}^{\pi}\frac{|\sin u|}{1+\cos^2u}du = 2\pi\int_0^{\pi}\frac{\sin u}{1+\cos^2u}du = 2\pi\left[-\tan^{-1}(\cos u)\right]_0^{\pi} = 2\pi\cdot\frac{\pi}{2} = \pi^2.$$
