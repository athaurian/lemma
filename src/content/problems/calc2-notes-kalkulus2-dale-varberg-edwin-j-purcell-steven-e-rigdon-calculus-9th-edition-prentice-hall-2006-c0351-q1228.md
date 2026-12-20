---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1228
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1228.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

28. $\int x^3\sqrt{4 - x^2}\,dx$

## Hint

Substitute $u = 4 - x^2$; then $x^3dx = x^2\cdot x\,dx = (4-u)\left(-\frac{du}{2}\right)$.

## Solution

Let $u = 4-x^2$, so $x^2 = 4-u$ and $x\,dx = -du/2$:
$$\int x^3\sqrt{4-x^2}\,dx = -\frac{1}{2}\int (4-u)u^{1/2}du = -\frac{4}{3}u^{3/2} + \frac{1}{5}u^{5/2} + C = -\frac{(4-x^2)^{3/2}(8+3x^2)}{15} + C.$$
