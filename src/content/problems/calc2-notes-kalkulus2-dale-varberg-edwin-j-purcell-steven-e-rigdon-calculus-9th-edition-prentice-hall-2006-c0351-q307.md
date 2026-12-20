---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q307
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q307.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 7-10, plot a slope field for each differential equation. Use the method of separation of variables (Section 3.9) or an integrating factor (Section 6.6) to find a particular solution of the differential equation that satisfies the given initial condition, and plot the particular solution.

7. $y' = \frac{1}{2}y$; $y(0) = \frac{1}{2}$

## Hint

The equation is separable. The slope field has horizontal isoclines, with slope $y/2$ at height $y$, so the solution through $(0,1/2)$ rises and steepens.

## Solution

The equation is separable:
$$\frac{dy}{y} = \frac{dx}{2}.$$
Integrating,
$$\ln|y| = \frac{x}{2}+C, \qquad y = Ke^{x/2}.$$
The initial condition $y(0) = \frac{1}{2}$ gives $K = \frac{1}{2}$, so
$$y = \frac{1}{2}e^{x/2}.$$
The slope field has slope $y/2$ at height $y$: flat on the $x$-axis, steeper as $y$ grows, and the same along every horizontal line. The particular solution starts at $(0,\frac{1}{2})$ and curves upward, staying above its starting height.
