---
id: calc1-notes-varberg-calculus-c0329-q12
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 22
question_label: 6.1 Exercise 22
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q12.py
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
- calc1-notes-varberg-calculus-c0329-q11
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

$y = x^2 - 9$, $y = (2x-1)(x+3)$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

Expand the second curve, find the intersections, and integrate the upper minus the lower curve.

## Solution

The curves are $y = x^2 - 9$ and $y = 2x^2 + 5x - 3$. They meet where
$$
x^2 - 9 = 2x^2 + 5x - 3 \iff x^2 + 5x + 6 = 0 \iff x = -3,\ -2.
$$
On $(-3,-2)$ the line-like parabola is above the first curve, so
$$
A = \int_{-3}^{-2} \left((2x^2 + 5x - 3) - (x^2 - 9)\right)dx
= \int_{-3}^{-2} (x^2 + 5x + 6)\,dx = \left[\frac{x^3}{3} + \frac{5x^2}{2} + 6x\right]_{-3}^{-2} = \boxed{\frac16}.
$$
The region is only one unit wide and about $\frac14$ tall, so $\frac16$ is plausible.
