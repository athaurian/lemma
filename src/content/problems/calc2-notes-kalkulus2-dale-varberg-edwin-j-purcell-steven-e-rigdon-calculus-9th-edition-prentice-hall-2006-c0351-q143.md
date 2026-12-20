---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q143
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 43
question_label: '43'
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

43. Prove that if the relative rate of change is a positive constant then the function must represent exponential growth.

## Hint

From $y'/y = c$ deduce $(\ln|y|)' = c$ and integrate.

## Solution

Suppose $\frac{y'}{y} = c$ with $c > 0$ a constant, on an interval where $y \neq 0$. Then
$$\frac{d}{dt}\ln|y| = c,$$
and integrating gives
$$\ln|y| = ct + C \implies |y| = Ke^{ct}, \qquad K = e^{C} > 0.$$
Since $y$ cannot change sign without passing through zero, $y = y(0)e^{ct}$ on that interval. Because $c > 0$, $e^{ct}$ increases without bound as $t$ grows, so the function grows exponentially.
