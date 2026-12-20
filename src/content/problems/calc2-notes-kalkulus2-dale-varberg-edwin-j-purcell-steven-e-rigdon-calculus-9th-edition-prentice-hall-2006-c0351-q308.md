---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q308
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q308.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 7-10, plot a slope field for each differential equation. Use the method of separation of variables (Section 3.9) or an integrating factor (Section 6.6) to find a particular solution of the differential equation that satisfies the given initial condition, and plot the particular solution.

8. $y' = -y$; $y(0) = 4$

## Hint

Separate variables. The slope field has slope $-y$ at height $y$, flat on the $x$-axis and increasingly steep downward as $y$ grows.

## Solution

The equation is separable:
$$\frac{dy}{y} = -dx.$$
Integrating,
$$\ln|y| = -x+C, \qquad y = Ke^{-x}.$$
The initial condition $y(0) = 4$ gives $K = 4$, so
$$y = 4e^{-x}.$$
The slope field is flat on the $x$-axis and points downward above it, more steeply at greater heights. The particular solution starts at $(0,4)$ and decays toward the $x$-axis without ever reaching it.
