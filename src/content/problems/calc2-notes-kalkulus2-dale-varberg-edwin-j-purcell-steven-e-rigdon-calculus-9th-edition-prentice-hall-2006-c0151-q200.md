---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q200
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q200.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$f(t) = t^3 + 3t^2 - 12$$

## Hint

Differentiate, factor out the common term, and locate the two critical points.

## Solution

Differentiate and factor:

$$f'(t) = 3t^2 + 6t = 3t(t + 2).$$

The critical points are $t = -2$ and $t = 0$. Checking a point in each interval: $f'(-3) = 9 > 0$, $f'(-1) = -3 < 0$, $f'(1) = 9 > 0$.

Hence $f$ is increasing on $(-\infty, -2] \cup [0, \infty)$ and decreasing on $[-2, 0]$.
