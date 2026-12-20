---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q253
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q253.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$f(x) = x^3 - 12x + \pi$$

## Hint

$f'(x) = 3(x - 2)(x + 2)$; evaluate $f''(x) = 6x$ at each critical point.

## Solution

$$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2), \qquad f''(x) = 6x.$$

Critical points: $x = -2$ and $x = 2$.

**(a) First Derivative Test.** $f' > 0$ on $(-\infty, -2)$, $f' < 0$ on $(-2, 2)$, $f' > 0$ on $(2, \infty)$: local maximum at $-2$, local minimum at $2$.

**(b) Second Derivative Test.** $f''(-2) = -12 < 0$ (local maximum); $f''(2) = 12 > 0$ (local minimum).

Values: $f(-2) = -8 + 24 + \pi = 16 + \pi$ (local maximum), $f(2) = 8 - 24 + \pi = \pi - 16$ (local minimum).
