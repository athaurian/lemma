---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q567
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 67
question_label: '67'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q567.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Where does the tangent line to $y = (x^2 + 1)^{-2}$ at $\left(1, \dfrac{1}{4}\right)$ cross the x-axis?

## Hint

The slope at $x = 1$ is $-\dfrac{1}{2}$. Write the tangent line and set $y = 0$.

## Solution

By the Chain Rule,

$$y' = -2(x^2 + 1)^{-3} \cdot 2x = \frac{-4x}{(x^2+1)^3}, \qquad y'(1) = -\frac{1}{2}.$$

The tangent line through $\left(1, \dfrac{1}{4}\right)$ is

$$y - \frac{1}{4} = -\frac{1}{2}(x - 1), \quad \text{that is} \quad y = -\frac{x}{2} + \frac{3}{4}.$$

Setting $y = 0$:

$$0 = -\frac{x}{2} + \frac{3}{4} \implies \frac{x}{2} = \frac{3}{4} \implies x = \frac{3}{2}.$$

Therefore the tangent line crosses the x-axis at $\left(\dfrac{3}{2}, 0\right)$.
