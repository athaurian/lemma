---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q505
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q505.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

51. $y = (1 + \sin^{-1} x)^3$

## Hint

Apply the chain rule twice: the cube gives $3(1+\sin^{-1}x)^2$ and then differentiate $\sin^{-1}x$.

## Solution

Let $u = 1 + \sin^{-1}x$. Then $y = u^3$ and
$$\frac{dy}{dx} = 3u^2\,\frac{du}{dx} = 3(1+\sin^{-1}x)^2\cdot\frac{1}{\sqrt{1-x^2}}.$$
Hence
$$\frac{dy}{dx} = \frac{3(1+\sin^{-1}x)^2}{\sqrt{1-x^2}},\qquad -1 < x < 1.$$
