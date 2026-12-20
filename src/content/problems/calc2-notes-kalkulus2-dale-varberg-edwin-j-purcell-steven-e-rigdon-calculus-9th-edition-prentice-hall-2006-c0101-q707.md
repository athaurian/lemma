---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q707
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q707.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

7. $4x^3 + 7xy^2 = 2y^3$

## Hint

Differentiate both sides, applying the Product Rule to $7xy^2$ and the Chain Rule to $2y^3$, then collect the $y'$ terms.

## Solution

Differentiating both sides with respect to $x$:

$$12x^2 + 7y^2 + 14xy\,y' = 6y^2\,y'.$$

Collect the $y'$ terms on one side:

$$12x^2 + 7y^2 = 6y^2\,y' - 14xy\,y' = y'\left(6y^2 - 14xy\right).$$

Hence

$$y' = \frac{12x^2 + 7y^2}{6y^2 - 14xy} = \frac{12x^2 + 7y^2}{2y(3y - 7x)}.$$
