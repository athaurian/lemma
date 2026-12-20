---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q350
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q350.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

Find the equation of the tangent line to $y = 1/(x^2 + 4)$ at the point $(1, 1/5)$.

## Hint

Differentiate with the Power Rule on $(x^2 + 4)^{-1}$, then evaluate at $x = 1$.

## Solution

Write $y = (x^2 + 4)^{-1}$. Then

$$y' = -(x^2 + 4)^{-2}(2x) = -\frac{2x}{(x^2 + 4)^2}.$$

At $x = 1$ the slope is $y'(1) = -\dfrac{2}{25}$, and the point is $(1, 1/5)$. The tangent line is

$$y - \frac{1}{5} = -\frac{2}{25}(x - 1),$$

that is, $y = -\dfrac{2}{25}x + \dfrac{7}{25}$.
