---
id: calc1-notes-varberg-calculus-c0329-q11
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 21
question_label: 6.1 Exercise 21
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q11.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q20
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q20
- calc1-notes-varberg-calculus-c0329-q19
- calc1-notes-varberg-calculus-c0329-q18
- calc1-notes-varberg-calculus-c0329-q17
- calc1-notes-varberg-calculus-c0329-q16
- calc1-notes-varberg-calculus-c0329-q15
- calc1-notes-varberg-calculus-c0329-q14
- calc1-notes-varberg-calculus-c0329-q13
- calc1-notes-varberg-calculus-c0329-q12
- calc1-notes-varberg-calculus-c0329-q10
- calc1-notes-varberg-calculus-c0329-q09
- calc1-notes-varberg-calculus-c0329-q08
- calc1-notes-varberg-calculus-c0329-q07
- calc1-notes-varberg-calculus-c0329-q06
- calc1-notes-varberg-calculus-c0329-q05
- calc1-notes-varberg-calculus-c0329-q04
- calc1-notes-varberg-calculus-c0329-q03
- calc1-notes-varberg-calculus-c0329-q02
- calc1-notes-varberg-calculus-c0329-q01
---

## Problem

$y = x^2 - 2x$, $y = -x^2$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

The curves meet where $x^2 - 2x = -x^2$; the parabola $y = -x^2$ opens downward.

## Solution

Intersections: $x^2 - 2x = -x^2 \iff 2x(x - 1) = 0$, so $x = 0$ and $x = 1$. On $(0,1)$, $-x^2 \ge x^2 - 2x$, hence
$$
A = \int_0^1 \left(-x^2 - (x^2 - 2x)\right)dx = \int_0^1 (2x - 2x^2)\,dx
= \left[x^2 - \frac{2x^3}{3}\right]_0^1 = \boxed{\frac{1}{3}}.
$$
The region is a lens of width $1$ and height at most $\frac12$, so $\frac13$ is reasonable.
