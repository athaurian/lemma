---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q196
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q196.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$g(x) = (x + 1)(x - 2)$$

## Hint

Expand or differentiate with the product rule, then solve $g'(x) = 0$ and check the sign on each side.

## Solution

Expand first: $g(x) = x^2 - x - 2$, so

$$g'(x) = 2x - 1.$$

The critical point is $x = \tfrac{1}{2}$.

- For $x < \tfrac{1}{2}$, $g'(x) < 0$, so $g$ is decreasing on $(-\infty, \tfrac{1}{2}]$.
- For $x > \tfrac{1}{2}$, $g'(x) > 0$, so $g$ is increasing on $[\tfrac{1}{2}, \infty)$.
