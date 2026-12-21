---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 66
question_label: "4.6 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x_1 + x_2 - x_3 &= 0 \\ -2x_1 - x_2 + 2x_3 &= 0 \\ -x_1 \qquad + x_3 &= 0 \end{aligned}$$

## Hint

Solve the system by elimination and write the solution as a linear combination of free parameters.

## Solution

From the third equation $x_1 = x_3$. The first then gives $x_3 + x_2 - x_3 = x_2 = 0$, and the second is satisfied automatically. Hence the solutions are
$$\mathbf{x} = (t, 0, t) = t(1, 0, 1).$$
A basis is $\{(1, 0, 1)\}$, and the dimension of the solution space is $1$.
