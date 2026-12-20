---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q201
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q201.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

1. $\dfrac{dy}{dx} + y = e^{-x}$

## Hint

This is first-order linear. Multiply by the integrating factor $e^{\int 1\,dx} = e^{x}$ and the left side collapses into a single derivative.

## Solution

Write the equation as $y' + y = e^{-x}$, so $P(x) = 1$ and the integrating factor is $e^{\int 1\,dx} = e^{x}$. Multiplying both sides by $e^{x}$,

$$e^{x}\frac{dy}{dx} + e^{x}y = 1.$$

The left side is exactly $\frac{d}{dx}\left(y e^{x}\right)$, so

$$\frac{d}{dx}\left(y e^{x}\right) = 1 \quad\Rightarrow\quad y e^{x} = x + C.$$

Solving for $y$,

$$y = (x + C)e^{-x}.$$

Check: $y' = (1 - x - C)e^{-x}$, hence $y' + y = (1 - x - C + x + C)e^{-x} = e^{-x}$.
