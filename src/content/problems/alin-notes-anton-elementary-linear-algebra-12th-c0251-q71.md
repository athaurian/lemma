---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 71
question_label: "4.6 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q71.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x + y + z &= 0 \\ 3x + 2y - 2z &= 0 \\ 4x + 3y - z &= 0 \\ 6x + 5y + z &= 0 \end{aligned}$$

## Hint

The third and fourth equations are combinations of the first two.

## Solution

The third equation is the sum of the first two and the fourth is $(3x + 2y - 2z) + 2(x + y + z) + (x + y + z)$ evaluated by combining the first two: $6x + 5y + z = 3(x + y + z) + (3x + 2y - 2z)$. So only the first two equations matter. From $z = -x - y$ and $3x + 2y - 2z = 0$,
$$3x + 2y + 2x + 2y = 5x + 4y = 0,$$
so $y = -\frac{5}{4}x$ and $z = \frac{1}{4}x$. Taking $x = 4t$ gives $\mathbf{x} = t(4, -5, 1)$.

A basis is $\{(4, -5, 1)\}$, and the dimension is $1$.
