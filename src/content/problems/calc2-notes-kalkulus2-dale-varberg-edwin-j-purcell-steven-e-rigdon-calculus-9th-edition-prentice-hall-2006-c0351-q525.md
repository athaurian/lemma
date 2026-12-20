---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q525
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 71
question_label: '71'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q525.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

71. $\int \frac{1}{x\sqrt{4x^2-9}}\, dx$

## Hint

Substitute $u = \sqrt{4x^2-9}$, or use the standard form $\int \frac{du}{u\sqrt{u^2-a^2}} = \frac{1}{a}\sec^{-1}\left|\frac{u}{a}\right| + C$.

## Solution

Let $u = \sqrt{4x^2-9}$, so $u^2 = 4x^2-9$, $u\,du = 4x\,dx$, and
$$\frac{dx}{x} = \frac{4x\,dx}{4x^2} = \frac{u\,du}{u^2+9}.$$
Then
$$\int \frac{dx}{x\sqrt{4x^2-9}} = \int \frac{1}{u}\cdot\frac{u\,du}{u^2+9} = \int \frac{du}{u^2+9} = \frac{1}{3}\tan^{-1}\left(\frac{u}{3}\right) + C.$$
Substituting back,
$$\int \frac{dx}{x\sqrt{4x^2-9}} = \frac{1}{3}\tan^{-1}\left(\frac{\sqrt{4x^2-9}}{3}\right) + C.$$
This equals $\frac{1}{3}\sec^{-1}\left(\frac{2|x|}{3}\right) + C$ on the domain $|x| > \frac{3}{2}$.
