---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q016
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q016.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

If $y = x^2 - 3$, find the values of $\Delta y$ and $dy$ in each case.

- (a) $x = 2$ and $dx = \Delta x = 0.5$
- (b) $x = 3$ and $dx = \Delta x = -0.12$

## Hint

$\Delta y = (x + \Delta x)^2 - x^2$ is the exact change, while $dy = 2x\,dx$ is the tangent-line change.

## Solution

Here $dy = 2x\,dx$, and the constant $-3$ cancels in $\Delta y$:

$$\Delta y = (x + \Delta x)^2 - x^2 = 2x\,\Delta x + (\Delta x)^2.$$

- (a) $x = 2$, $dx = \Delta x = 0.5$: $dy = 2(2)(0.5) = \boxed{2}$, and $\Delta y = (2.5)^2 - (2)^2 = 6.25 - 4 = \boxed{2.25}$.
- (b) $x = 3$, $dx = \Delta x = -0.12$: $dy = 2(3)(-0.12) = \boxed{-0.72}$, and $\Delta y = (2.88)^2 - (3)^2 = 8.2944 - 9 = \boxed{-0.7056}$.
