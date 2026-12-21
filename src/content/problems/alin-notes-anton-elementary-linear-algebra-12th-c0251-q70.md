---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 70
question_label: "4.6 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q70.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x_1 - 4x_2 + 3x_3 - x_4 &= 0 \\ 2x_1 - 8x_2 + 6x_3 - 2x_4 &= 0 \end{aligned}$$

## Hint

The two equations are proportional, so there is one equation in four unknowns.

## Solution

The second equation is twice the first, so the solution set is $x_1 = 4x_2 - 3x_3 + x_4$. With free parameters $x_2 = r$, $x_3 = s$, $x_4 = t$,
$$\mathbf{x} = r(4, 1, 0, 0) + s(-3, 0, 1, 0) + t(1, 0, 0, 1).$$
A basis is $\{(4, 1, 0, 0), (-3, 0, 1, 0), (1, 0, 0, 1)\}$, and the dimension is $3$.
