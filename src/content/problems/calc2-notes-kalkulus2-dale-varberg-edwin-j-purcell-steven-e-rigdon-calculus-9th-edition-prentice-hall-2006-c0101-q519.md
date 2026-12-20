---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q519
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q519.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \dfrac{(x + 1)^{2}}{3x - 4}$$

## Hint

Apply the quotient rule, differentiating the numerator with the Chain Rule.

## Solution

With numerator $u = (x + 1)^{2}$ and denominator $v = 3x - 4$, the quotient rule gives

$$D_x y = \dfrac{u'v - uv'}{v^{2}} = \dfrac{2(x + 1)(3x - 4) - (x + 1)^{2}\cdot 3}{(3x - 4)^{2}}.$$

Factor out $x + 1$ in the numerator:

$$D_x y = \dfrac{(x + 1)\left[2(3x - 4) - 3(x + 1)\right]}{(3x - 4)^{2}} = \dfrac{(x + 1)(6x - 8 - 3x - 3)}{(3x - 4)^{2}} = \dfrac{(x + 1)(3x - 11)}{(3x - 4)^{2}}.$$
