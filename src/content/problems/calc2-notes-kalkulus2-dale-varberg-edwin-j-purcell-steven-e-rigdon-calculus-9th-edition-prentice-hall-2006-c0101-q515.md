---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q515
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q515.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \cos\left(\dfrac{3x^{2}}{x + 2}\right)$$

## Hint

The outer function is $\cos$ and the inner function is a quotient, so combine the Chain Rule with the quotient rule.

## Solution

Let $u = \dfrac{3x^{2}}{x + 2}$, so $y = \cos u$ and

$$D_x y = -\sin u\cdot \dfrac{du}{dx}.$$

By the quotient rule,

$$\dfrac{du}{dx} = \dfrac{6x(x + 2) - 3x^{2}}{(x + 2)^{2}} = \dfrac{3x^{2} + 12x}{(x + 2)^{2}} = \dfrac{3x(x + 4)}{(x + 2)^{2}}.$$

Therefore

$$D_x y = -\sin\left(\dfrac{3x^{2}}{x + 2}\right)\cdot \dfrac{3x(x + 4)}{(x + 2)^{2}}.$$
