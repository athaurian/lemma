---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1233
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1233.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

33. $\int x(3x + 10)^{49}\,dx$

## Hint

Substitute $u = 3x + 10$, so $x = (u-10)/3$.

## Solution

Let $u = 3x+10$, $dx = du/3$:
$$\int x(3x+10)^{49}dx = \frac{1}{9}\int (u-10)u^{49}du = \frac{u^{51}}{459} - \frac{10u^{50}}{450} + C = \frac{(3x+10)^{51}}{459} - \frac{(3x+10)^{50}}{45} + C.$$
