---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q446
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q446.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 39-54, find $dy/dx$.

46. $y = e^x\arcsin x^2$

## Hint

Product rule, and chain rule for $\frac{d}{dx}\arcsin(x^2)$.

## Solution

By the product rule,

$$\frac{dy}{dx} = e^x\arcsin(x^2) + e^x\frac{d}{dx}\arcsin(x^2).$$

With $u = x^2$, $\frac{d}{du}\arcsin u = \frac{1}{\sqrt{1-u^2}}$ and $u' = 2x$, so

$$\frac{d}{dx}\arcsin(x^2) = \frac{2x}{\sqrt{1-x^4}}.$$

Therefore

$$\frac{dy}{dx} = e^x\arcsin(x^2) + \frac{2xe^x}{\sqrt{1-x^4}}, \qquad |x| < 1.$$
