---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q520
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q520.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \dfrac{2x - 3}{(x^{2} + 4)^{2}}$$

## Hint

Apply the quotient rule and use the Chain Rule to differentiate $(x^{2} + 4)^{2}$.

## Solution

With numerator $u = 2x - 3$ and denominator $v = (x^{2} + 4)^{2}$, we have $u' = 2$ and $v' = 2(x^{2} + 4)(2x) = 4x(x^{2} + 4)$. Then

$$D_x y = \dfrac{2(x^{2} + 4)^{2} - (2x - 3)\cdot 4x(x^{2} + 4)}{(x^{2} + 4)^{4}}.$$

Cancel one factor of $x^{2} + 4$:

$$D_x y = \dfrac{2(x^{2} + 4) - 4x(2x - 3)}{(x^{2} + 4)^{3}} = \dfrac{2x^{2} + 8 - 8x^{2} + 12x}{(x^{2} + 4)^{3}} = \dfrac{-6x^{2} + 12x + 8}{(x^{2} + 4)^{3}}.$$
