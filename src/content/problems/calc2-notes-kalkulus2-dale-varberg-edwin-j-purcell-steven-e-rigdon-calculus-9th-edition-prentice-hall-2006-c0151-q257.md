---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q257
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q257.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$r(z) = z^4 + 4$$

## Hint

The only critical point is $z = 0$, where $r''$ vanishes; fall back on the sign of $r'$ on each side.

## Solution

$$r'(z) = 4z^3, \qquad r''(z) = 12z^2.$$

Critical point: $z = 0$.

**(a) First Derivative Test.** $r'(z) < 0$ for $z < 0$ and $r'(z) > 0$ for $z > 0$: the derivative changes from negative to positive, so $z = 0$ gives a local minimum.

**(b) Second Derivative Test.** $r''(0) = 0$, so the test is inconclusive here (part (a) settles it).

Value: $r(0) = 4$ (local minimum).
