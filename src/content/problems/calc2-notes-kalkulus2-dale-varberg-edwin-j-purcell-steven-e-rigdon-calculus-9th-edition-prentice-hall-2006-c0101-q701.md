---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q701
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q701.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

1. $y^2 - x^2 = 1$

## Hint

Differentiate both sides with respect to $x$, remembering that $y$ depends on $x$, then solve the resulting equation for $y'$.

## Solution

Differentiate each term with respect to $x$. The Chain Rule gives $\dfrac{d}{dx}\left(y^2\right) = 2y\,y'$, while $\dfrac{d}{dx}\left(x^2\right) = 2x$:

$$2y\,y' - 2x = 0.$$

Solve for $y'$:

$$y' = \frac{x}{y}.$$

Therefore $D_x y = \dfrac{x}{y}$, defined for $y \neq 0$.
