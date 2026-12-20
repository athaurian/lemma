---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1225
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1225.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

25. $\int x^5\sqrt[3]{x^3 + 4}\,dx$

## Hint

Substitute $u = x^3 + 4$; then $x^5dx = x^3\cdot x^2dx = (u-4)\,du/3$.

## Solution

Let $u = x^3+4$, so $x^3 = u-4$ and $x^2dx = du/3$:
$$\int x^5\sqrt[3]{x^3+4}\,dx = \frac{1}{3}\int (u-4)u^{1/3}du = \frac{1}{3}\left(\frac{3}{7}u^{7/3} - 3u^{4/3}\right) + C = \frac{1}{7}(x^3+4)^{7/3} - (x^3+4)^{4/3} + C.$$
