---
id: calc1-notes-varberg-calculus-c0366-q13
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 13
question_label: 6.6 Exercise 13
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q13.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q16
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q16
- calc1-notes-varberg-calculus-c0366-q15
- calc1-notes-varberg-calculus-c0366-q14
- calc1-notes-varberg-calculus-c0366-q11
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$y = 2x - 4$, $y = 2\sqrt{x}$, $x = 1$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

The curves meet where $2x-4 = 2\sqrt{x}$; on $[1,4]$ the square root is the upper curve and $x = 1$ is the left edge of the region.

## Solution

Squaring $2x - 4 = 2\sqrt{x}$ gives $(x-2)^2 = x$, that is $x^2 - 5x + 4 = 0$, with roots $x = 1$ and $x = 4$; but $x = 1$ is extraneous ($2\sqrt{1} = 2 \neq -2 = 2\cdot 1 - 4$), so the curves meet only at $x = 4$. On $[1,4]$ we have $2\sqrt{x} \ge 2x - 4$. The area is
$$A = \int_1^4 (2\sqrt{x} - 2x + 4)\,dx = \left[\frac{4}{3}x^{3/2} - x^2 + 4x\right]_1^4 = \frac{32}{3} - 13 = \frac{19}{3}.$$
For the moments,
$$\int_1^4 x(2\sqrt{x} - 2x + 4)\,dx = \left[\frac{4}{5}x^{5/2} - \frac{2x^3}{3} + 2x^2\right]_1^4 = \frac{128}{5} - 42 + 30 = \frac{64}{5},$$
$$\frac{1}{2}\int_1^4 \left[(2\sqrt{x})^2 - (2x-4)^2\right]dx = \frac{1}{2}\int_1^4 (20x - 4x^2 - 16)\,dx = \frac{1}{2}\left[10x^2 - \frac{4x^3}{3} - 16x\right]_1^4 = \frac{1}{2}\cdot 18 = 9.$$
Hence
$$\bar{x} = \frac{64/5}{19/3} = \frac{192}{95}, \qquad \bar{y} = \frac{9}{19/3} = \frac{27}{19}.$$
The centroid is $\boxed{(192/95, 27/19)}$.
