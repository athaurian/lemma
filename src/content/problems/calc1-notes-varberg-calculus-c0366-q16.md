---
id: calc1-notes-varberg-calculus-c0366-q16
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 16
question_label: 6.6 Exercise 16
points: null
language: en
topics:
- integral-applications
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q16.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q15
- calc1-notes-varberg-calculus-c0366-q14
- calc1-notes-varberg-calculus-c0366-q13
- calc1-notes-varberg-calculus-c0366-q11
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$x = y^2 - 3y - 4$, $x = -y$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

Find the intersections in $y$, then integrate horizontally: $x_{\text{right}} - x_{\text{left}} = (-y) - (y^2-3y-4)$.

## Solution

Set $y^2 - 3y - 4 = -y$, i.e. $y^2 - 2y - 4 = 0$, so $y = 1 \pm \sqrt{5}$. On this interval $-y \ge y^2 - 3y - 4$. The area is
$$A = \int_{1-\sqrt{5}}^{1+\sqrt{5}} (-y^2 + 2y + 4)\,dy = \frac{20\sqrt{5}}{3}.$$
Using horizontal strips, the strip center is $\frac{x_1 + x_2}{2} = \frac{(y^2-3y-4) + (-y)}{2} = \frac{y^2 - 4y - 4}{2}$, so
$$\bar{x} = \frac{1}{A}\int \frac{y^2-4y-4}{2}(-y^2+2y+4)\,dy = -3,$$
$$\bar{y} = \frac{1}{A}\int y(-y^2+2y+4)\,dy = 1.$$
The centroid is $\boxed{(-3, 1)}$.
