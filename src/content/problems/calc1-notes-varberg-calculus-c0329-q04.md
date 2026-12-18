---
id: calc1-notes-varberg-calculus-c0329-q04
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 14
question_label: 6.1 Exercise 14
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q04.py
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
- calc1-notes-varberg-calculus-c0329-q03
- calc1-notes-varberg-calculus-c0329-q02
- calc1-notes-varberg-calculus-c0329-q01
---

## Problem

$y = x^2 - 4x - 5$, $y = 0$, between $x = -1$ and $x = 4$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

The roots are $-1$ and $5$; on $[-1,4]$ the parabola is at or below the axis.

## Solution

$y = (x-5)(x+1)$ has roots $-1$ and $5$, so $y \le 0$ on $[-1,4]$.
$$
A = -\int_{-1}^4 (x^2 - 4x - 5)\,dx = -\left[\frac{x^3}{3} - 2x^2 - 5x\right]_{-1}^4
= -\left(-\frac{92}{3} - \frac{8}{3}\right) = \boxed{\frac{100}{3}}.
$$
Here $-\frac{92}{3}$ is the antiderivative at $4$ and $\frac{8}{3}$ at $-1$; the area $100/3 \approx 33.3$ sits inside the $5 \times 9$ box of the region, which is reasonable.
