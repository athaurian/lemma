---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q003
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q003.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

Find $dy$.

$$y = (2x + 3)^{-4}$$

## Hint

Use the chain rule on the outer power, keeping the inner derivative $2$.

## Solution

Let $u = 2x + 3$, so $y = u^{-4}$ and $\frac{du}{dx} = 2$. By the chain rule,

$$\frac{dy}{dx} = -4u^{-5}\cdot 2 = -8(2x + 3)^{-5}.$$

Therefore

$$dy = -8(2x + 3)^{-5}\,dx = -\frac{8}{(2x + 3)^5}\,dx.$$
