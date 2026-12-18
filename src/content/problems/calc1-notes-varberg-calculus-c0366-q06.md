---
id: "calc1-notes-varberg-calculus-c0366-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 6
question_label: "6.6 Exercise 6"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q06.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The masses and coordinates of a system of particles are given by the following: $5, (-3, 2)$; $6, (-2, -2)$; $2, (3, 5)$; $7, (4, 3)$; $1, (7, -1)$. Find the moments of this system with respect to the coordinate axes, and find the coordinates of the center of mass.

## Hint

Use $M_y = \sum m_i x_i$, $M_x = \sum m_i y_i$, and divide each by the total mass.

## Solution

The total mass is $m = 5 + 6 + 2 + 7 + 1 = 21$. Then
$$M_y = 5(-3) + 6(-2) + 2(3) + 7(4) + 1(7) = -15 - 12 + 6 + 28 + 7 = 14,$$
$$M_x = 5(2) + 6(-2) + 2(5) + 7(3) + 1(-1) = 10 - 12 + 10 + 21 - 1 = 28.$$
Therefore
$$\bar{x} = \frac{14}{21} = \frac{2}{3}, \qquad \bar{y} = \frac{28}{21} = \frac{4}{3},$$
so the center of mass is $\boxed{(2/3, 4/3)}$.
