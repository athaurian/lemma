---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 67
question_label: "4.6 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q67.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} 3x_1 + x_2 + x_3 + x_4 &= 0 \\ 5x_1 - x_2 + x_3 - x_4 &= 0 \end{aligned}$$

## Hint

There are four unknowns and two independent equations, so expect a two-parameter solution.

## Solution

Adding the equations gives $8x_1 + 2x_3 = 0$, so $x_3 = -4x_1$. The first equation then gives $x_2 = -3x_1 - x_3 - x_4 = x_1 - x_4$. With free parameters $x_1$ and $x_4$,
$$\mathbf{x} = (x_1, x_1 - x_4, -4x_1, x_4) = x_1(1, 1, -4, 0) + x_4(0, -1, 0, 1).$$
A basis is $\{(1, 1, -4, 0), (0, -1, 0, 1)\}$, and the dimension is $2$.
