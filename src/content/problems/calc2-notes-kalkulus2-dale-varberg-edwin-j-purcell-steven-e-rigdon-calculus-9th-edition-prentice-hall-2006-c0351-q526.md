---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q526
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 72
question_label: '72'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q526.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

72. $\int \frac{x+1}{\sqrt{4-9x^2}}\, dx$

## Hint

Split the integrand into $\frac{x}{\sqrt{4-9x^2}}$ and $\frac{1}{\sqrt{4-9x^2}}$, then integrate each piece.

## Solution

Split the integral:
$$\int \frac{x+1}{\sqrt{4-9x^2}}\, dx = \int \frac{x}{\sqrt{4-9x^2}}\, dx + \int \frac{dx}{\sqrt{4-9x^2}}.$$
For the first, let $u = 4-9x^2$, $du = -18x\,dx$:
$$\int \frac{x}{\sqrt{4-9x^2}}\, dx = -\frac{1}{18}\int u^{-1/2}du = -\frac{1}{9}\sqrt{4-9x^2}.$$
For the second, write $4-9x^2 = 4\left(1-\left(\frac{3x}{2}\right)^2\right)$ and substitute $v = \frac{3x}{2}$:
$$\int \frac{dx}{\sqrt{4-9x^2}} = \frac{1}{2}\cdot\frac{2}{3}\int \frac{dv}{\sqrt{1-v^2}} = \frac{1}{3}\sin^{-1}\left(\frac{3x}{2}\right).$$
Therefore
$$\int \frac{x+1}{\sqrt{4-9x^2}}\, dx = -\frac{1}{9}\sqrt{4-9x^2} + \frac{1}{3}\sin^{-1}\left(\frac{3x}{2}\right) + C.$$
