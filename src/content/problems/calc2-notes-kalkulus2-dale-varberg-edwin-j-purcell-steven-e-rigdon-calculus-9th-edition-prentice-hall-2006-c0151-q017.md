---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q017
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q017.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

If $y = x^4 + 2x$, find the values of $\Delta y$ and $dy$ in each case.

- (a) $x = 2$ and $dx = \Delta x = 1$
- (b) $x = 2$ and $dx = \Delta x = 0.005$

## Hint

$dy = (4x^3 + 2)\,dx$ is the tangent-line change, and $\Delta y$ is the exact change.

## Solution

Here $dy = (4x^3 + 2)\,dx$ and $\Delta y = (x + \Delta x)^4 + 2(x + \Delta x) - (x^4 + 2x)$.

- (a) $x = 2$, $dx = \Delta x = 1$: $dy = (4\cdot 8 + 2)(1) = \boxed{34}$, and $\Delta y = (3^4 + 6) - (2^4 + 4) = 87 - 20 = \boxed{67}$.
- (b) $x = 2$, $dx = \Delta x = 0.005$: $dy = 34(0.005) = \boxed{0.17}$, and $\Delta y = (2.005)^4 + 2(2.005) - 20 = \boxed{0.170601}$ (rounded), slightly larger than $dy$ because $\Delta x > 0$.
