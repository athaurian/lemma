---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q524
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 70
question_label: '70'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q524.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

70. $\int \frac{1}{2x^2+8x+25}\, dx$

## Hint

Factor $2$ from the quadratic, then complete the square: $2x^2+8x+25 = 2\left((x+2)^2+\frac{17}{2}\right)$.

## Solution

Factor and complete the square:
$$2x^2+8x+25 = 2\left(x^2+4x+\frac{25}{2}\right) = 2\left((x+2)^2+\frac{17}{2}\right).$$
With $u = x+2$, $du = dx$,
$$\int \frac{dx}{2x^2+8x+25} = \frac{1}{2}\int \frac{du}{u^2+\frac{17}{2}} = \frac{1}{2}\cdot\frac{1}{\sqrt{17/2}}\tan^{-1}\left(\frac{u}{\sqrt{17/2}}\right) + C.$$
Since $\frac{1}{2}\cdot\frac{1}{\sqrt{17/2}} = \frac{1}{\sqrt{34}}$ and $\frac{u}{\sqrt{17/2}} = \frac{2u}{\sqrt{34}}$,
$$\int \frac{dx}{2x^2+8x+25} = \frac{1}{\sqrt{34}}\tan^{-1}\left(\frac{2(x+2)}{\sqrt{34}}\right) + C.$$
