---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q506
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q506.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

52. $y = \sin^{-1}\left(\frac{1}{x^2+4}\right)$

## Hint

Set $u = \frac{1}{x^2+4}$ and combine $\frac{d}{dx}\sin^{-1}u = \frac{u'}{\sqrt{1-u^2}}$ with the quotient rule.

## Solution

Let $u = \frac{1}{x^2+4}$. Then $u' = -\frac{2x}{(x^2+4)^2}$ and
$$\frac{dy}{dx} = \frac{u'}{\sqrt{1-u^2}}.$$
Now
$$1 - u^2 = 1 - \frac{1}{(x^2+4)^2} = \frac{(x^2+4)^2-1}{(x^2+4)^2} = \frac{(x^2+3)(x^2+5)}{(x^2+4)^2},$$
and since $x^2+4 > 0$,
$$\sqrt{1-u^2} = \frac{\sqrt{(x^2+3)(x^2+5)}}{x^2+4}.$$
Therefore
$$\frac{dy}{dx} = -\frac{2x}{(x^2+4)^2}\cdot\frac{x^2+4}{\sqrt{(x^2+3)(x^2+5)}} = -\frac{2x}{(x^2+4)\sqrt{(x^2+3)(x^2+5)}}.$$
