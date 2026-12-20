---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q508
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q508.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

54. $y = x\operatorname{arcsec}(x^2 + 1)$

## Hint

Use the product rule, then the chain rule with $\frac{d}{du}\sec^{-1}u = \frac{1}{|u|\sqrt{u^2-1}}$.

## Solution

By the product rule,
$$\frac{dy}{dx} = \sec^{-1}(x^2+1) + x\cdot\frac{2x}{(x^2+1)\sqrt{(x^2+1)^2-1}}.$$
Since $(x^2+1)^2-1 = x^4+2x^2 = x^2(x^2+2)$, we have $\sqrt{(x^2+1)^2-1} = |x|\sqrt{x^2+2}$. Therefore
$$\frac{dy}{dx} = \sec^{-1}(x^2+1) + \frac{2x^2}{(x^2+1)|x|\sqrt{x^2+2}}.$$
For $x > 0$ the second term simplifies to $\frac{2x}{(x^2+1)\sqrt{x^2+2}}$.
