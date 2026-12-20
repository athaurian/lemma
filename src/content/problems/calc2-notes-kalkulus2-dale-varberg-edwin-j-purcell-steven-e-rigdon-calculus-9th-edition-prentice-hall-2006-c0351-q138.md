---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q138
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 38
question_label: '38'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Show that the differential equation
$$\frac{dy}{dt} = ay + b$$
has solution
$$y = \left(y_0 + \frac{b}{a}\right)e^{at} - \frac{b}{a}.$$
Assume that \(a \neq 0\).

## Hint

Separate: $\frac{dy}{ay+b} = dt$, integrate, and use $y(0) = y_0$.

## Solution

Separate the variables:
$$\frac{dy}{ay+b} = dt \implies \frac{1}{a}\ln|ay+b| = t + C.$$
Exponentiating,
$$ay + b = Ke^{at}.$$
From $y(0) = y_0$, $K = ay_0 + b$, so
$$y = \frac{(ay_0+b)e^{at} - b}{a} = \left(y_0 + \frac{b}{a}\right)e^{at} - \frac{b}{a}.$$
Check: $y' = a\left(y_0 + \frac{b}{a}\right)e^{at} = ay + b$, and $y(0) = y_0$.
