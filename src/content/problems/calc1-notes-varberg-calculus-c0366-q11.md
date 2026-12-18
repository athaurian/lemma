---
id: calc1-notes-varberg-calculus-c0366-q11
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 11
question_label: 6.6 Exercise 11
points: null
language: en
topics:
- integral-applications
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q11.py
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
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$y = x^3$, $y = 0$, $x = 1$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

Short integrals: $\int_0^1 x\cdot x^3\,dx$ and $\int_0^1 x^6/2\,dx$ over the area $\int_0^1 x^3\,dx$.

## Solution

The area is $A = \int_0^1 x^3\,dx = 1/4$. Then
$$
\bar{x} = \frac{1}{A}\int_0^1 x^4\,dx = 4\cdot\frac{1}{5} = \frac{4}{5}, \qquad
\bar{y} = \frac{1}{A}\int_0^1 \frac{x^6}{2}\,dx = 4\cdot\frac{1}{14} = \frac{2}{7}.
$$
The centroid is $\boxed{(4/5, 2/7)}$.
