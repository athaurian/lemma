---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1103
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1103.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

3. $\int_0^2 x(x^2 + 1)^5\,dx$

## Hint

Substitute $u = x^2 + 1$, $du = 2x\,dx$.

## Solution

Let $u = x^2 + 1$; then $x\,dx = du/2$, $u = 1$ at $x = 0$, and $u = 5$ at $x = 2$:
$$\int_0^2 x(x^2+1)^5dx = \frac{1}{2}\int_1^5 u^5\,du = \frac{1}{12}\left[u^6\right]_1^5 = \frac{15625 - 1}{12} = 1302.$$
