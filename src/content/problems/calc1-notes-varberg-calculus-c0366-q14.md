---
id: calc1-notes-varberg-calculus-c0366-q14
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 14
question_label: 6.6 Exercise 14
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q14.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q16
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q16
- calc1-notes-varberg-calculus-c0366-q15
- calc1-notes-varberg-calculus-c0366-q13
- calc1-notes-varberg-calculus-c0366-q11
- calc1-notes-varberg-calculus-c0366-q10
- calc1-notes-varberg-calculus-c0366-q09
- calc1-notes-varberg-calculus-c0366-q08
---

## Problem

$y = x^2$, $y = x + 3$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

The curves meet where $x^2 = x+3$; the line is the upper curve between the two intersections.

## Solution

The curves meet where $x^2 = x + 3$, i.e. $x = \frac{1 \pm \sqrt{13}}{2}$; call them $a$ and $b$ with $a < b$. On $[a,b]$ the line is above the parabola. The area is
$$
A = \int_a^b (x + 3 - x^2)\,dx = \frac{13\sqrt{13}}{6}.
$$
For the moments,
$$
\int_a^b x(x + 3 - x^2)\,dx = \frac{13\sqrt{13}}{12}, \qquad
\frac{1}{2}\int_a^b \left[(x+3)^2 - x^4\right]dx = \frac{143\sqrt{13}}{30},
$$
so
$$
\bar{x} = \frac{13\sqrt{13}/12}{13\sqrt{13}/6} = \frac{1}{2}, \qquad
\bar{y} = \frac{143\sqrt{13}/30}{13\sqrt{13}/6} = \frac{11}{5}.
$$
The centroid is $\boxed{(1/2, 11/5)}$.
