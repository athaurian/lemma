---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q513
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q513.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \left(\dfrac{x + 1}{x - 1}\right)^{3}$$

## Hint

Apply the Chain Rule with outer power $3$, then differentiate the quotient with the quotient rule.

## Solution

Write $y = u^{3}$ with $u = \dfrac{x + 1}{x - 1}$. Then

$$D_x y = 3u^{2}\cdot \dfrac{du}{dx}.$$

By the quotient rule,

$$\dfrac{du}{dx} = \dfrac{(x - 1) - (x + 1)}{(x - 1)^{2}} = \dfrac{-2}{(x - 1)^{2}}.$$

Therefore

$$D_x y = 3\left(\dfrac{x + 1}{x - 1}\right)^{2}\cdot \dfrac{-2}{(x - 1)^{2}} = \dfrac{-6(x + 1)^{2}}{(x - 1)^{4}}.$$
