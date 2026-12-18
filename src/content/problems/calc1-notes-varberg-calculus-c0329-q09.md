---
id: calc1-notes-varberg-calculus-c0329-q09
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 19
question_label: 6.1 Exercise 19
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q09.py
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

$y = (x-3)(x-1)$, $y = x$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

Find the two intersection points, then integrate line minus parabola between them.

## Solution

The curves meet where $(x-3)(x-1) = x$, i.e. $x^2 - 5x + 3 = 0$, so $x = \frac{5 \pm \sqrt{13}}{2}$.
Between these roots the line is above the parabola, so
$$
A = \int_{\frac{5-\sqrt{13}}{2}}^{\frac{5+\sqrt{13}}{2}} \left(x - (x^2 - 4x + 3)\right)dx
= \int (-x^2 + 5x - 3)\,dx = \frac{(\sqrt{13})^3}{6} = \boxed{\frac{13\sqrt{13}}{6}} \approx 7.81,
$$
using that the area between the roots of a downward parabola is $\frac{(\text{root gap})^3}{6}$.
The root gap is $\sqrt{13} \approx 3.6$ and the largest vertical separation is about $3.25$, so $7.81$ is reasonable.
