---
id: calc1-notes-varberg-calculus-c0366-q23
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 23
question_label: 6.6 Exercise 23
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q23.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q22
- calc1-notes-varberg-calculus-c0366-q21
---

## Problem

The region with vertices $(-2,2)$, $(-1,2)$, $(-1,0)$, $(4,0)$, $(4,1)$, $(2,1)$, $(2,4)$, and $(-2,4)$.

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Cut along $x = -1$, $x = 2$, $x = 4$ and $y = 0$, $y = 1$, $y = 2$, $y = 4$ into rectangles.

## Solution

Divide the region into the rectangles
- $A$: $[-2,2]\times[2,4]$, area $8$, centroid $(0, 3)$;
- $B$: $[-1,2]\times[0,2]$, area $6$, centroid $(1/2, 1)$;
- $C$: $[2,4]\times[0,1]$, area $2$, centroid $(3, 1/2)$.

The total area is $16$. Adding moments,
$$
M_y = 8\cdot 0 + 6\cdot\frac{1}{2} + 2\cdot 3 = 9, \qquad
M_x = 8\cdot 3 + 6\cdot 1 + 2\cdot\frac{1}{2} = 31.
$$
Hence
$$
\bar{x} = \frac{9}{16}, \qquad \bar{y} = \frac{31}{16}.
$$
The centroid is $\boxed{(9/16, 31/16)}$.
