---
id: calc1-notes-varberg-calculus-c0329-q05
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 15
question_label: 6.1 Exercise 15
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q05.py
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
- calc1-notes-varberg-calculus-c0329-q04
- calc1-notes-varberg-calculus-c0329-q03
- calc1-notes-varberg-calculus-c0329-q02
- calc1-notes-varberg-calculus-c0329-q01
---

## Problem

$y = \frac{1}{4}(x^2 - 7)$, $y = 0$, between $x = 0$ and $x = 2$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

The zeros are $\pm\sqrt{7}$, beyond $x=2$, so the curve is below the axis on $[0,2]$.

## Solution

Since $\sqrt{7} > 2$, the curve is negative on $[0,2]$.
$$
A = -\int_0^2 \frac{x^2 - 7}{4}\,dx = \frac{1}{4}\int_0^2 (7 - x^2)\,dx
= \frac{1}{4}\left[7x - \frac{x^3}{3}\right]_0^2 = \frac{1}{4}\cdot\frac{34}{3} = \boxed{\frac{17}{6}}.
$$
The region fits in a $2\times \frac{7}{4}$ box of area $3.5$, and $17/6 \approx 2.83$ is consistent.
