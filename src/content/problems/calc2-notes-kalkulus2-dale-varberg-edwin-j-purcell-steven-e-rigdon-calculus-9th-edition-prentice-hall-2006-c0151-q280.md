---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q280
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q280.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$H(x) = |x^2 - 1| \text{ on } [-2, 2]$$

## Hint

Split at $x = \pm 1$, where $x^2 - 1$ changes sign, and examine each piece.

## Solution

$$H(x) = \begin{cases} x^2 - 1, & |x| \ge 1, \\ 1 - x^2, & |x| < 1. \end{cases}$$

- On $[-2, -1]$: $H = x^2 - 1$ increases from $H(-1) = 0$ to $H(-2) = 3$.
- On $[-1, 1]$: $H = 1 - x^2$, with maximum $H(0) = 1$ and minima $H(\pm 1) = 0$.
- On $[1, 2]$: $H = x^2 - 1$ increases from $H(1) = 0$ to $H(2) = 3$.

Hence the global maximum is

$$\boxed{3 \text{ at } x = \pm 2}$$

and the global minimum is

$$\boxed{0 \text{ at } x = \pm 1}.$$

(Critical points also include $x = 0$, a local maximum with value $1$.)
