---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q608
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q608.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 1-8, find $d^3y/dx^3$.

$y = \dfrac{3x}{1 - x}$

## Hint

Write the function as $3x(1 - x)^{-1}$ and use the product rule together with the chain rule.

## Solution

Write $y = 3x(1 - x)^{-1}$. Then

$$y' = 3(1 - x)^{-1} + 3x(1 - x)^{-2} = \dfrac{3(1 - x) + 3x}{(1 - x)^2} = \dfrac{3}{(1 - x)^2}$$

$$y'' = 6(1 - x)^{-3}$$

$$y''' = 18(1 - x)^{-4}$$

Therefore $\dfrac{d^3y}{dx^3} = \dfrac{18}{(1 - x)^4}$.
