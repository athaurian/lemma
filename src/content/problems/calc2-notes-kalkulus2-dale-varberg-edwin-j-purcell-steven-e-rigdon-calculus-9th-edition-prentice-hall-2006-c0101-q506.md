---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q506
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q506.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = (x^{2} - x + 1)^{-7}$$

## Hint

Use the power rule with exponent $-7$ and the inner function $x^{2} - x + 1$.

## Solution

Write $y = u^{-7}$ with $u = x^{2} - x + 1$, so $\dfrac{du}{dx} = 2x - 1$. Then

$$D_x y = -7u^{-8}\cdot \dfrac{du}{dx} = -7(x^{2} - x + 1)^{-8}(2x - 1) = \dfrac{-7(2x - 1)}{(x^{2} - x + 1)^{8}}.$$
