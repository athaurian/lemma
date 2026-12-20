---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1238
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1238.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

38. $\int x^5 e^{x^3}\,dx$

## Hint

Substitute $u = x^3$ first, then integrate $u e^u$ by parts.

## Solution

Let $u = x^3$, $du = 3x^2dx$, so $x^5dx = u\,du/3$:
$$\int x^5e^{x^3}dx = \frac{1}{3}\int ue^u\,du = \frac{1}{3}(u-1)e^u + C = \frac{(x^3-1)e^{x^3}}{3} + C.$$
