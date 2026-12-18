---
id: calc1-notes-varberg-calculus-c0329-q03
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 13
question_label: 6.1 Exercise 13
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q03.py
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
- calc1-notes-varberg-calculus-c0329-q11
- calc1-notes-varberg-calculus-c0329-q10
- calc1-notes-varberg-calculus-c0329-q09
- calc1-notes-varberg-calculus-c0329-q08
- calc1-notes-varberg-calculus-c0329-q07
- calc1-notes-varberg-calculus-c0329-q06
- calc1-notes-varberg-calculus-c0329-q05
- calc1-notes-varberg-calculus-c0329-q04
- calc1-notes-varberg-calculus-c0329-q02
- calc1-notes-varberg-calculus-c0329-q01
---

## Problem

$y = (x-4)(x+2)$, $y = 0$, between $x = 0$ and $x = 3$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

The parabola has roots $-2$ and $4$, so it is below the $x$-axis on $[0,3]$; integrate its negative.

## Solution

The parabola $y = x^2 - 2x - 8$ has roots $x = -2$ and $x = 4$, so it lies below the $x$-axis on $[0,3]$.
$$A = -\int_0^3 (x^2 - 2x - 8)\,dx = -\left[\frac{x^3}{3} - x^2 - 8x\right]_0^3 = -(9 - 9 - 24) = \boxed{24}.$$
The region fills most of the $3\times 8$ box between the curve's lowest point and the axis, so $24$ is plausible.
