---
id: calc1-notes-varberg-calculus-c0366-q22
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 22
question_label: 6.6 Exercise 22
points: null
language: en
topics:
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q22.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q23
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q23
- calc1-notes-varberg-calculus-c0366-q21
---

## Problem

The region with vertices $(-3,-3)$, $(-3,4)$, $(1,4)$, $(1,-2)$, $(0,-2)$, $(0,-1)$, $(-2,-1)$, and $(-2,-3)$.

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Cut the region into rectangles along $x = -2$, $x = 0$, $x = 1$ and $y = -2$, $y = -1$, $y = 4$.

## Solution

Divide the region into the rectangles
- $A$: $[0,1]\times[-2,4]$, area $6$, centroid $(1/2, 1)$;
- $B$: $[-2,0]\times[-1,4]$, area $10$, centroid $(-1, 3/2)$;
- $C$: $[-3,-2]\times[-3,4]$, area $7$, centroid $(-5/2, 1/2)$.

The total area is $23$. Then
$$M_y = 6\cdot\frac{1}{2} + 10\cdot(-1) + 7\cdot\left(-\frac{5}{2}\right) = 3 - 10 - \frac{35}{2} = -\frac{49}{2},$$
$$M_x = 6\cdot 1 + 10\cdot\frac{3}{2} + 7\cdot\frac{1}{2} = 6 + 15 + \frac{7}{2} = \frac{49}{2}.$$
Hence
$$\bar{x} = \frac{-49/2}{23} = -\frac{49}{46}, \qquad \bar{y} = \frac{49/2}{23} = \frac{49}{46}.$$
The centroid is $\boxed{(-49/46, 49/46)}$.
