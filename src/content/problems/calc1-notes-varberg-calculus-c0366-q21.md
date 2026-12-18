---
id: calc1-notes-varberg-calculus-c0366-q21
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 21
question_label: 6.6 Exercise 21
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q21.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q23
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q23
- calc1-notes-varberg-calculus-c0366-q22
---

## Problem

The region with vertices $(-2,-1)$, $(-2,1)$, $(2,1)$, $(2,0)$, $(1,0)$, and $(1,-1)$.

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Split the region into the rectangle $[-2,2]\times[0,1]$ and the rectangle $[-2,1]\times[-1,0]$.

## Solution

Divide the region into
- $A$: the rectangle $[-2,2]\times[0,1]$, with area $4$ and centroid $(0, 1/2)$;
- $B$: the rectangle $[-2,1]\times[-1,0]$, with area $3$ and centroid $(-1/2, -1/2)$.

The total area is $7$. Adding moments,
$$
M_y = 4\cdot 0 + 3\cdot\left(-\frac{1}{2}\right) = -\frac{3}{2}, \qquad
M_x = 4\cdot\frac{1}{2} + 3\cdot\left(-\frac{1}{2}\right) = \frac{1}{2}.
$$
Hence
$$
\bar{x} = -\frac{3}{14}, \qquad \bar{y} = \frac{1}{14}.
$$
The centroid is $\boxed{(-3/14, 1/14)}$.
