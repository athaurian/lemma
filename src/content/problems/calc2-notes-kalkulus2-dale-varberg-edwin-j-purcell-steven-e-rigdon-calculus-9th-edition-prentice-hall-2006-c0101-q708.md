---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q708
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q708.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

8. $x^2y = 1 + y^2x$

## Hint

Use the Product Rule on both sides, remembering that $y$ is a function of $x$.

## Solution

Differentiating both sides with respect to $x$:

$$2xy + x^2y' = 2yy'x + y^2.$$

Collect the $y'$ terms:

$$x^2y' - 2xyy' = y^2 - 2xy,$$

$$y'\left(x^2 - 2xy\right) = y^2 - 2xy.$$

Hence

$$y' = \frac{y^2 - 2xy}{x^2 - 2xy} = \frac{y(y - 2x)}{x(x - 2y)}.$$
