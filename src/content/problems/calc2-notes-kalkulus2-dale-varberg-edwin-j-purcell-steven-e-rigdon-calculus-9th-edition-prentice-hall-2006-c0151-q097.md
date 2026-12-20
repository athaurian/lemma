---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q097
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q097.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dx}\left(\frac{4x^2-2}{x^3+x}\right)$$

## Hint

Quotient rule with $u=4x^2-2$ and $v=x^3+x$.

## Solution

With $u=4x^2-2$ and $v=x^3+x$, so that $u'=8x$ and $v'=3x^2+1$:

$$\frac{d}{dx}\left(\frac{4x^2-2}{x^3+x}\right)=\frac{8x(x^3+x)-(4x^2-2)(3x^2+1)}{(x^3+x)^2}.$$

The numerator is

$$8x^4+8x^2-(12x^4+4x^2-6x^2-2)=8x^4+8x^2-12x^4+2x^2+2=-4x^4+10x^2+2,$$

so

$$\boxed{\frac{-4x^4+10x^2+2}{(x^3+x)^2}}.$$
