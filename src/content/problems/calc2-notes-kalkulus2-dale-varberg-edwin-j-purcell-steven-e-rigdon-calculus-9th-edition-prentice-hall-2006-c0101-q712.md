---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q712
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q712.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

12. $\cos(xy^2) = y^2 + x$

## Hint

Differentiate both sides, using the Chain Rule on $\cos(xy^2)$ and on $y^2$, then collect the $y'$ terms.

## Solution

Differentiating both sides with respect to $x$:

$$-\sin(xy^2)\left(y^2 + 2xy\,y'\right) = 2y\,y' + 1.$$

Expand and collect the $y'$ terms:

$$-y^2\sin(xy^2) - 2xy\sin(xy^2)\,y' = 2y\,y' + 1,$$

$$y'\left(-2xy\sin(xy^2) - 2y\right) = 1 + y^2\sin(xy^2).$$

Hence

$$y' = -\frac{1 + y^2\sin(xy^2)}{2y\left(1 + x\sin(xy^2)\right)}.$$
