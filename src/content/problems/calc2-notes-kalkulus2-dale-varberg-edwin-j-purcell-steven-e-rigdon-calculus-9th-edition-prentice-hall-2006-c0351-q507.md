---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q507
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q507.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

53. $y = \tan^{-1}(\ln x^2)$

## Hint

Differentiate the inner function $\ln x^2 = 2\ln x$, then apply $\frac{d}{dx}\tan^{-1}u = \frac{u'}{1+u^2}$.

## Solution

Let $u = \ln x^2$. Since $\frac{du}{dx} = \frac{2x}{x^2} = \frac{2}{x}$,
$$\frac{dy}{dx} = \frac{1}{1+u^2}\cdot\frac{du}{dx} = \frac{1}{1+(\ln x^2)^2}\cdot\frac{2}{x}.$$
Hence
$$\frac{dy}{dx} = \frac{2}{x\left(1+(\ln x^2)^2\right)},\qquad x \neq 0.$$
