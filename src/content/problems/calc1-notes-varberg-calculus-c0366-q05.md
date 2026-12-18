---
id: "calc1-notes-varberg-calculus-c0366-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 5
question_label: "6.6 Exercise 5"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q05.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The masses and coordinates of a system of particles in the coordinate plane are given by the following: $2, (1, 1)$; $3, (7, 1)$; $4, (-2, -5)$; $6, (-1, 0)$; $2, (4, 6)$. Find the moments of this system with respect to the coordinate axes, and find the coordinates of the center of mass.

## Hint

$M_y = \sum m_i x_i$ (moment about the $y$-axis), $M_x = \sum m_i y_i$, and $(\bar{x},\bar{y}) = (M_y, M_x)/m$.

## Solution

The total mass is $m = 2 + 3 + 4 + 6 + 2 = 17$. The moments are
$$M_y = \sum m_i x_i = 2(1) + 3(7) + 4(-2) + 6(-1) + 2(4) = 2 + 21 - 8 - 6 + 8 = \boxed{17},$$
$$M_x = \sum m_i y_i = 2(1) + 3(1) + 4(-5) + 6(0) + 2(6) = 2 + 3 - 20 + 0 + 12 = \boxed{-3}.$$
Therefore
$$\bar{x} = \frac{M_y}{m} = \boxed{1}, \qquad \bar{y} = \frac{M_x}{m} = \boxed{-\frac{3}{17}}.$$
The center of mass is $(1, -3/17)$.
