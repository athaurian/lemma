---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q521
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 67
question_label: '67'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q521.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

67. $\int \frac{1}{\sqrt{12-9x^2}}\, dx$

## Hint

Factor $12$ out of the radical, write $12-9x^2 = 12\left(1-\left(\frac{\sqrt{3}x}{2}\right)^2\right)$, and substitute $u = \frac{\sqrt{3}x}{2}$.

## Solution

Factor the radicand:
$$12-9x^2 = 12\left(1-\frac{3x^2}{4}\right) = 12\left(1-\left(\frac{\sqrt{3}x}{2}\right)^2\right).$$
With $u = \frac{\sqrt{3}x}{2}$, $du = \frac{\sqrt{3}}{2}dx$, so $dx = \frac{2}{\sqrt{3}}du$ and
$$\int \frac{dx}{\sqrt{12-9x^2}} = \frac{1}{2\sqrt{3}}\cdot\frac{2}{\sqrt{3}}\int \frac{du}{\sqrt{1-u^2}} = \frac{1}{3}\sin^{-1}u + C = \frac{1}{3}\sin^{-1}\left(\frac{\sqrt{3}x}{2}\right) + C.$$
