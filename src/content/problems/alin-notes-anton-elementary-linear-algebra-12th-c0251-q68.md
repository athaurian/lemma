---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 68
question_label: "4.6 Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q68.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} 2x_1 + x_2 + 3x_3 &= 0 \\ x_1 \qquad + 5x_3 &= 0 \\ x_2 + x_3 &= 0 \end{aligned}$$

## Hint

Substitute the second and third equations into the first.

## Solution

The second equation gives $x_1 = -5x_3$ and the third gives $x_2 = -x_3$. Substituting into the first,
$$2(-5x_3) - x_3 + 3x_3 = -8x_3 = 0,$$
so $x_3 = 0$ and therefore $x_1 = x_2 = 0$. The solution space is $\{\mathbf{0}\}$, whose basis is the empty set, and its dimension is $0$.
