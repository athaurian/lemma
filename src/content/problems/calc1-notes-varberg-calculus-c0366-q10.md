---
id: calc1-notes-varberg-calculus-c0366-q10
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 10
question_label: 6.6 Exercise 10
points: null
language: en
topics:
- integral-applications
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q10.py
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
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$y = \frac{1}{3}x^2$, $y = 0$, $x = 4$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

This is a parabolic spandrel; use the standard centroid formulas for the region under $y = cx^2$ on $[0,a]$.

## Solution

The area is
$$A = \int_0^4 \frac{x^2}{3}\,dx = \frac{64}{9}.$$
Then
$$\bar{x} = \frac{1}{A}\int_0^4 x\cdot\frac{x^2}{3}\,dx = \frac{9}{64}\cdot\frac{64}{3} = 3$$
(since $\int_0^4 x^3/3\,dx = 64/3$), and
$$\bar{y} = \frac{1}{A}\int_0^4 \frac{1}{2}\left(\frac{x^2}{3}\right)^2 dx = \frac{9}{64}\cdot\frac{1}{2}\cdot\frac{x^5}{45}\Big|_0^4 = \frac{9}{64}\cdot\frac{1024}{90} = \frac{8}{5}.$$
The centroid is $\boxed{(3, 8/5)}$.
