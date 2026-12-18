---
id: calc1-notes-varberg-calculus-c0366-q08
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 8
question_label: 6.6 Exercise 8
points: null
language: en
topics:
- integral-applications
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q08.py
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
- calc1-notes-varberg-calculus-c0366-q09
---

## Problem

$y = 2 - x$, $y = 0$, $x = 0$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

For the region between $y = f(x)$ and the $x$-axis, $\bar{x} = \frac{\int x f\,dx}{\int f\,dx}$ and $\bar{y} = \frac{\frac{1}{2}\int f^2\,dx}{\int f\,dx}$.

## Solution

The region is the triangle with vertices $(0,0)$, $(0,2)$, and $(2,0)$; its area is $A = \int_0^2 (2-x)\,dx = 2$. Then
$$\bar{x} = \frac{1}{A}\int_0^2 x(2-x)\,dx = \frac{1}{2}\left[x^2 - \frac{x^3}{3}\right]_0^2 = \frac{1}{2}\cdot\frac{4}{3} = \frac{2}{3},$$
$$\bar{y} = \frac{1}{A}\int_0^2 \frac{(2-x)^2}{2}\,dx = \frac{1}{2}\cdot\frac{1}{2}\left[-\frac{(2-x)^3}{3}\right]_0^2 = \frac{1}{4}\cdot\frac{8}{3} = \frac{2}{3}.$$
The centroid is $\boxed{(2/3, 2/3)}$, one third of the way in from each leg, as expected for a triangle.
