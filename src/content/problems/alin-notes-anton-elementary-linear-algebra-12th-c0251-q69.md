---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 69
question_label: "4.6 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q69.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x_1 - 3x_2 + x_3 &= 0 \\ 2x_1 - 6x_2 + 2x_3 &= 0 \\ 3x_1 - 9x_2 + 3x_3 &= 0 \end{aligned}$$

## Hint

The three equations are multiples of one another.

## Solution

The second and third equations are $2$ times and $3$ times the first, so the solution set is the single equation $x_1 = 3x_2 - x_3$. With free parameters $x_2 = s$ and $x_3 = t$,
$$\mathbf{x} = s(3, 1, 0) + t(-1, 0, 1).$$
A basis is $\{(3, 1, 0), (-1, 0, 1)\}$, and the dimension is $2$.
