---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q265
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q265.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$f(x) = (x - 2)^5$$

## Hint

$f'(x) = 5(x - 2)^4$ is never negative.

## Solution

$$f'(x) = 5(x - 2)^4, \qquad f''(x) = 20(x - 2)^3.$$

Critical point: $x = 2$.

$f''(2) = 0$, so the second derivative test is inconclusive. Since $(x - 2)^4 \ge 0$ for all $x$, $f'$ does not change sign at $2$: the function is increasing on both sides. So $x = 2$ gives neither a local maximum nor a local minimum (it is a horizontal inflection point, with $f(2) = 0$).
