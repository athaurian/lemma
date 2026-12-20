---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q302
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 2
question_label: '2'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 372 / book p. 363)
has_diagram: false
---

## Problem

In Problems 1-4, a slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

2. $y(0) = 6$

Figure description: The slope field on $0 \le x \le 3$, $0 \le y \le 20$ has segments that depend only on $y$, all point upward, and steepen as $y$ grows.

## Hint

The segments are parallel along each horizontal line and their slope grows in proportion to $y$, so try $y' = ky$.

## Solution

All segments at height $y$ are parallel, so $f$ depends only on $y$, and every slope is positive because all segments point upward. The slope is proportional to $y$, which gives
$$y' = \frac{1}{2}y.$$
Separating variables, $\frac{dy}{y} = \frac{dx}{2}$, so $y = Ce^{x/2}$. The initial condition $y(0) = 6$ gives $C = 6$ and
$$y(x) = 6e^{x/2}.$$
As $x \to \infty$, $y \to \infty$, so $\lim_{x\to\infty} y(x) = \infty$. At $x = 2$,
$$y(2) = 6e \approx 16.31.$$
The sketched solution curve rises ever more steeply, in agreement with the field.
