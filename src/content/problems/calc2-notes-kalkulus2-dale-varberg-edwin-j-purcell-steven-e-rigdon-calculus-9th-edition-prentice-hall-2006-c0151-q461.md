---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q461
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q461.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Show that $f(x) = \sin 2x$ satisfies a Lipschitz condition with constant 2 on the interval $(-\infty,\infty)$. See Problem 38.

## Hint

Compute $f'(x)$ and bound $|f'(x)|$ by 2, then apply Problem 38.

## Solution

$$f'(x) = 2\cos 2x, \qquad |f'(x)| = 2|\cos 2x| \le 2.$$
By Problem 38 with $M = 2$ and $(a,b) = (-\infty,\infty)$,
$$|\sin 2x_2 - \sin 2x_1| \le 2|x_2 - x_1|$$
for all real $x_1, x_2$.

$$\boxed{|f(x_2)-f(x_1)| \le 2|x_2-x_1|}$$
