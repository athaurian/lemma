---
id: calc1-notes-varberg-calculus-c0366-q15
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 15
question_label: 6.6 Exercise 15
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q15.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q16
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q16
- calc1-notes-varberg-calculus-c0366-q14
- calc1-notes-varberg-calculus-c0366-q13
- calc1-notes-varberg-calculus-c0366-q11
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$x = y^2$, $x = 2$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

The region is symmetric about the $x$-axis, so $\bar{y} = 0$; integrate in $y$ for $\bar{x}$.

## Solution

The parabola $x = y^2$ meets $x = 2$ at $y = \pm\sqrt{2}$. The region is symmetric about the $x$-axis, so $\bar{y} = 0$. Its area is
$$A = \int_{-\sqrt{2}}^{\sqrt{2}} (2 - y^2)\,dy = \frac{8\sqrt{2}}{3}.$$
A horizontal strip at height $y$ has center $x = \frac{2 + y^2}{2}$, so
$$\bar{x} = \frac{1}{A}\int_{-\sqrt{2}}^{\sqrt{2}} \frac{2 + y^2}{2}(2 - y^2)\,dy = \frac{1}{A}\cdot\frac{16\sqrt{2}}{5} = \frac{16\sqrt{2}/5}{8\sqrt{2}/3} = \frac{6}{5}.$$
The centroid is $\boxed{(6/5, 0)}$.
