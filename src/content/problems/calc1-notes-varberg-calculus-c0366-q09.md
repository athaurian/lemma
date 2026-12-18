---
id: calc1-notes-varberg-calculus-c0366-q09
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 9
question_label: 6.6 Exercise 9
points: null
language: en
topics:
- integral-applications
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q09.py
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
- calc1-notes-varberg-calculus-c0366-q13
- calc1-notes-varberg-calculus-c0366-q11
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$y = 2 - x^2$, $y = 0$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

The region under a downward parabola is symmetric about the $y$-axis, so $\bar{x} = 0$.

## Solution

The parabola meets the $x$-axis at $x = \pm\sqrt{2}$. By symmetry $\bar{x} = 0$. The area is
$$A = \int_{-\sqrt{2}}^{\sqrt{2}} (2 - x^2)\,dx = 2\left[2x - \frac{x^3}{3}\right]_0^{\sqrt{2}} = 2\left(2\sqrt{2} - \frac{2\sqrt{2}}{3}\right) = \frac{8\sqrt{2}}{3}.$$
For $\bar{y}$,
$$\frac{1}{2}\int_{-\sqrt{2}}^{\sqrt{2}} (2 - x^2)^2\,dx = \int_0^{\sqrt{2}} (4 - 4x^2 + x^4)\,dx = 4\sqrt{2} - \frac{8\sqrt{2}}{3} + \frac{4\sqrt{2}}{5} = \frac{32\sqrt{2}}{15}.$$
Thus
$$\bar{y} = \frac{32\sqrt{2}/15}{8\sqrt{2}/3} = \frac{4}{5}.$$
The centroid is $\boxed{(0, 4/5)}$.
