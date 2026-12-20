---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q346
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q346.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

An advertising flyer is to contain 50 square inches of printed matter, with 2-inch margins at the top and bottom and 1-inch margins on each side. What dimensions for the flyer would use the least paper?

## Hint

If the printed matter is $x$ by $y$ with $xy = 50$, the paper is $(x + 2)$ by $(y + 4)$.

## Solution

Let the printed matter measure $x$ by $y$ inches, so $xy = 50$. The flyer measures $x + 2$ inches across and $y + 4$ inches down, and its area is

$$A = (x + 2)(y + 4) = xy + 4x + 2y + 8 = 58 + 4x + \frac{100}{x}.$$

$$A'(x) = 4 - \frac{100}{x^{2}} = 0 \implies x = 5, \qquad y = 10.$$

Since $A''(x) = \frac{200}{x^{3}} > 0$, this is the minimum. The flyer is

$$\boxed{7 \text{ inches by } 14 \text{ inches}}.$$
