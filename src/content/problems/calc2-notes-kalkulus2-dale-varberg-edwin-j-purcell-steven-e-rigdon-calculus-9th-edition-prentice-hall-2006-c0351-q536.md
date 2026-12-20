---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q536
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 82
question_label: '82'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

82. Show the result in Problem 81 by differentiating the right side to get the integrand.

## Hint

Differentiate $\sin^{-1}(x/a)$ with the chain rule, remembering $a > 0$.

## Solution

Differentiate the right side with respect to $x$:
$$\frac{d}{dx}\left[\sin^{-1}\left(\frac{x}{a}\right)+C\right] = \frac{1}{\sqrt{1-\left(\frac{x}{a}\right)^2}}\cdot\frac{1}{a}.$$
Since $a > 0$,
$$\frac{1}{a\sqrt{1-\frac{x^2}{a^2}}} = \frac{1}{\sqrt{a^2\left(1-\frac{x^2}{a^2}\right)}} = \frac{1}{\sqrt{a^2-x^2}},$$
which is the integrand. Hence $\int \frac{dx}{\sqrt{a^2-x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$.
