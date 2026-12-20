---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q252
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q252.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$f(x) = x^3 - 6x^2 + 4$$

## Hint

$f'(x) = 3x(x - 4)$; the second derivative $6x - 12$ decides each critical point immediately.

## Solution

$$f'(x) = 3x^2 - 12x = 3x(x - 4), \qquad f''(x) = 6x - 12.$$

Critical points: $x = 0$ and $x = 4$.

**(a) First Derivative Test.** $f' > 0$ on $(-\infty, 0)$, $f' < 0$ on $(0, 4)$, $f' > 0$ on $(4, \infty)$. So $f$ changes from increasing to decreasing at $0$ (local maximum) and from decreasing to increasing at $4$ (local minimum).

**(b) Second Derivative Test.** $f''(0) = -12 < 0$, so $x = 0$ is a local maximum; $f''(4) = 12 > 0$, so $x = 4$ is a local minimum.

Values: $f(0) = 4$ (local maximum), $f(4) = 64 - 96 + 4 = -28$ (local minimum).
