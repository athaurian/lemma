---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q144
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Besides providing an easy way to differentiate products, logarithmic differentiation also provides a measure of the *relative or fractional* rate of change, defined as $y'/y$. We explore this concept in Problems 41-44.

44. Prove that if the relative rate of change is a negative constant then the function must represent exponential decay.

## Hint

Repeat the argument of Problem 43 with $c < 0$.

## Solution

Suppose $\frac{y'}{y} = c$ with $c < 0$ a constant. As in Problem 43,
$$\frac{d}{dt}\ln|y| = c \implies |y| = Ke^{ct}, \qquad K > 0,$$
hence $y = y(0)e^{ct}$ on any interval where $y \neq 0$. Writing $c = -r$ with $r > 0$,
$$y = y(0)e^{-rt},$$
which decays exponentially toward zero as $t$ grows.
