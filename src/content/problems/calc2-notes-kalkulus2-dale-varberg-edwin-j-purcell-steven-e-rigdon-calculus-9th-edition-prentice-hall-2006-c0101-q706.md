---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q706
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q706.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

6. $x^2 + 2x^2 y + 3xy = 0$

## Hint

Apply the Product Rule to $2x^2 y$ and to $3xy$, then collect the terms containing $y'$.

## Solution

Differentiate term by term, using the Product Rule on $2x^2 y$ and $3xy$:

$$2x + \left(4xy + 2x^2 y'\right) + \left(3y + 3xy'\right) = 0.$$

Collect the terms with $y'$:

$$y'\left(2x^2 + 3x\right) + 2x + 4xy + 3y = 0.$$

Hence

$$y' = -\frac{2x + 4xy + 3y}{2x^2 + 3x}.$$

Therefore $D_x y = -\dfrac{2x + 4xy + 3y}{x(2x + 3)}$, defined for $x \neq 0$ and $x \neq -\dfrac{3}{2}$.
