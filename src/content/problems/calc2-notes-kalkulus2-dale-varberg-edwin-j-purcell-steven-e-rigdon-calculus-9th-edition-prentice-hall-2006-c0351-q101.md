---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q101
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q101.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

In Problems 1-4, solve the given differential equation subject to the given condition. Note that $y(a)$ denotes the value of $y$ at $t = a$.

1. $\frac{dy}{dt} = -6y$, $y(0) = 4$

## Hint

Separate the variables and use the initial condition to fix the constant.

## Solution

Write the equation as
$$\frac{dy}{y} = -6\,dt.$$
Integrating both sides gives
$$\ln|y| = -6t + C,$$
so $y = Ke^{-6t}$. The condition $y(0) = 4$ gives $K = 4$, hence
$$y = 4e^{-6t}.$$
Check: $y' = -24e^{-6t} = -6y$ and $y(0) = 4$.
