---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q178
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q178.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$f(s) = |3s-2|; \qquad I = [-1,4]$$

## Hint

The absolute value has a corner where $3s-2 = 0$.

## Solution

$$f(s) = |3s-2| = 
\begin{cases}
2-3s, & s \le \tfrac{2}{3},\\
3s-2, & s \ge \tfrac{2}{3},
\end{cases}
\qquad
f'(s) = 
\begin{cases}
-3, & s < \tfrac{2}{3},\\
3, & s > \tfrac{2}{3}.
\end{cases}
$$

The derivative never vanishes and fails to exist at $s = \tfrac{2}{3}$. Values:

$$f(-1) = 5, \qquad f\left(\tfrac{2}{3}\right) = 0, \qquad f(4) = 10.$$

$$\boxed{\text{Maximum } 10 \text{ at } s = 4; \quad \text{minimum } 0 \text{ at } s = \tfrac{2}{3}}$$

Critical point: $s = \tfrac{2}{3}$ (singular).
