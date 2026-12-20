---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q301
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 1
question_label: '1'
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

1. $y(0) = 5$

Figure description: The slope field on $0 \le x \le 3$, $0 \le y \le 20$ has segments that depend only on $y$, are flat along $y = 12$, point upward below that line and downward above it.

## Hint

All segments at a given height are parallel, so the equation has the form $y' = f(y)$. Read the equilibrium height where the segments are flat, then match the steepness with a logistic equation.

## Solution

The field is the same in every column, so $f$ depends only on $y$. It vanishes along $y = 12$, is positive for $0 < y < 12$, and is negative for $y > 12$. A logistic equation with carrying capacity $12$,
$$y' = 0.1\,y(12-y),$$
reproduces these readings: flat at $y = 12$, upward below it, downward above it, with the slope growing away from the line.

Since $y' > 0$ on $0 < y < 12$, the solution with $y(0) = 5$ increases and stays below $12$, so
$$\lim_{x\to\infty} y(x) = 12.$$

The logistic equation is solved by
$$y(x) = \frac{12}{1+\left(\frac{12}{5}-1\right)e^{-1.2x}} = \frac{12}{1+1.4\,e^{-1.2x}}.$$
At $x = 2$,
$$y(2) = \frac{12}{1+1.4\,e^{-2.4}} \approx 10.65,$$
and following the solution curve drawn from $(0,5)$ on the slope field gives $y(2) \approx 10.5$.
