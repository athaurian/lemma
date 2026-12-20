---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q007
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q007.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

Find $dy$.

$$y = (7x^2 + 3x - 1)^{-3/2}$$

## Hint

Use the chain rule with the outer exponent $-\frac{3}{2}$ and inner derivative $14x + 3$.

## Solution

Let $u = 7x^2 + 3x - 1$, so $\frac{du}{dx} = 14x + 3$ and $y = u^{-3/2}$. Then

$$\frac{dy}{dx} = -\frac{3}{2}u^{-5/2}(14x + 3) = -\frac{3(14x + 3)}{2}(7x^2 + 3x - 1)^{-5/2},$$

so

$$dy = -\frac{3(14x + 3)}{2(7x^2 + 3x - 1)^{5/2}}\,dx.$$
