---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q202
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q202.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

2. $(x + 1)\dfrac{dy}{dx} + y = x^{2} - 1$

## Hint

The left side is already the derivative of the product $(x+1)y$, so integrate both sides directly.

## Solution

Since $(x+1)y' + y = \frac{d}{dx}\left((x+1)y\right)$, the equation reads

$$\frac{d}{dx}\left((x+1)y\right) = x^{2} - 1.$$

Integrating both sides,

$$(x+1)y = \frac{x^{3}}{3} - x + C,$$

so

$$y = \frac{x^{3}/3 - x + C}{x+1}$$

on any interval that does not contain $x = -1$.
