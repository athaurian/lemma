---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1226
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1226.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

26. $\int x^{13}\sqrt{x^7 + 1}\,dx$

## Hint

Substitute $u = x^7 + 1$; then $x^{13}dx = x^6\cdot x^7dx = (u-1)\,du/7$.

## Solution

Let $u = x^7+1$, so $x^7 = u-1$ and $x^6dx = du/7$:
$$\int x^{13}\sqrt{x^7+1}\,dx = \frac{1}{7}\int (u-1)u^{1/2}du = \frac{1}{7}\left(\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right) + C = \frac{2}{35}(x^7+1)^{5/2} - \frac{2}{21}(x^7+1)^{3/2} + C.$$
