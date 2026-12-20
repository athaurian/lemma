---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q146
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q146.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

The Census Bureau estimates that the growth rate \(k\) of the world population will decrease by roughly 0.0002 per year for the next few decades. In 2004, \(k\) was 0.0132.

(a) Express \(k\) as a function of time \(t\), where \(t\) is measured in years since 2004.

(b) Find a differential equation that models the population \(y\) for this problem.

(c) Solve the differential equation with the additional condition that the population in 2004 (\(t = 0\)) was 6.4 billion.

(d) Graph the population \(y\) for the next 300 years.

(e) With this model, when will the population reach a maximum? When will the population drop below the 2004 level?

## Hint

Parts (a)-(c): $k(t) = 0.0132 - 0.0002t$ and $y = 6.4e^{0.0132t - 0.0001t^2}$. For (e), the maximum is where $k(t) = 0$ and the 2004 level is recovered where the exponent returns to zero.

## Solution

(a) $k(t) = 0.0132 - 0.0002t$.

(b) $\frac{dy}{dt} = k(t)y = (0.0132 - 0.0002t)y$.

(c) Separating and integrating,
$$\ln\frac{y}{6.4} = \int_0^t (0.0132 - 0.0002s)\,ds = 0.0132t - 0.0001t^2,$$
so
$$y(t) = 6.4e^{0.0132t - 0.0001t^2}.$$

(d) The graph rises from $y(0) = 6.4$ to a maximum at $t = 66$ and then falls, crossing $y = 6.4$ again at $t = 132$.

(e) $y$ is largest when the exponent $0.0132t - 0.0001t^2 = t(0.0132 - 0.0001t)$ is largest, that is when $k(t) = 0$, at $t = 66$ (the year 2070). The exponent returns to zero at $t = 132$, so the population drops below the 2004 level in the year 2136.
