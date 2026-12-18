---
id: "calc1-notes-varberg-calculus-c0366-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 24
question_label: "6.6 Exercise 24"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q24.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region bounded by the polygon with vertices $(0,0)$, $(-1,0)$, $(-1,1)$, $(-3,1)$, $(-3,-2)$, $(0,-2)$, $(0,-4)$, $(4,-4)$, $(4,3)$, $(0,3)$, with a rectangular hole with corners $(1,1)$, $(3,1)$, $(3,-2)$, $(1,-2)$.

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Treat the hole as a negative piece: compute the moments of the outer region and subtract those of the rectangle.

## Solution

Divide the outer region into rectangles: take the rectangle $[0,4]\times[-4,3]$ (area $28$, centroid $(2,-1/2)$), add $[-3,0]\times[-2,1]$ (area $9$, centroid $(-3/2,-1/2)$), and remove the notch $[-1,0]\times[0,1]$ (area $1$, centroid $(-1/2,1/2)$). Then the outer region has
$$
A_{\text{out}} = 28 + 9 - 1 = 36, \qquad
M_y = 28\cdot 2 + 9\cdot\left(-\frac{3}{2}\right) - 1\cdot\left(-\frac{1}{2}\right) = 43, \qquad
M_x = 28\cdot\left(-\frac{1}{2}\right) + 9\cdot\left(-\frac{1}{2}\right) - 1\cdot\frac{1}{2} = -19,
$$
so its centroid is $(43/36, -19/36)$. The rectangular hole $[1,3]\times[-2,1]$ has area $6$ and centroid $(2, -1/2)$.

Treating the hole as a negative piece,
$$
A = 36 - 6 = 30, \qquad
M_y = 43 - 6\cdot 2 = 31, \qquad
M_x = -19 - 6\cdot\left(-\frac{1}{2}\right) = -16.
$$
Hence
$$
\bar{x} = \frac{31}{30}, \qquad \bar{y} = -\frac{8}{15}.
$$
The centroid is $\boxed{(31/30, -8/15)}$.
