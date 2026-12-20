---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q445
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q445.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 39-54, find $dy/dx$.

45. $y = x^3\tan^{-1}(e^x)$

## Hint

Product rule, and chain rule for the derivative of $\tan^{-1}(e^x)$.

## Solution

By the product rule,

$$\frac{dy}{dx} = 3x^2\tan^{-1}(e^x) + x^3\frac{d}{dx}\tan^{-1}(e^x).$$

Since $\frac{d}{du}\tan^{-1} u = \frac{1}{1+u^2}$ and $u = e^x$,

$$\frac{d}{dx}\tan^{-1}(e^x) = \frac{e^x}{1+e^{2x}}.$$

Therefore

$$\frac{dy}{dx} = 3x^2\tan^{-1}(e^x) + \frac{x^3e^x}{1+e^{2x}}.$$
