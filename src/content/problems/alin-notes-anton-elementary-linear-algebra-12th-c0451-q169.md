---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 169
question_label: "8.3 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, find the dimension $n$ of the solution space $W$ of $A\mathbf{x} = \mathbf{0}$, and then construct an isomorphism between $W$ and $\mathbb{R}^{n}$.

$$A = \begin{bmatrix} 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 \end{bmatrix}$$

## Hint

The second row is the sum of the first and third, and the fourth row repeats the third.

## Solution

The rows satisfy $r_2 = r_1+r_3$ and $r_4 = r_3$, so $\operatorname{rank}(A) = 2$ and
$$n = 4-2 = 2.$$
The solution space is $x_1+x_3 = 0$ and $x_2+x_4 = 0$, that is, $W = \{(x_1, x_2, -x_1, -x_2)\}$. The map
$$T : W \to \mathbb{R}^{2}, \qquad T(x_1, x_2, x_3, x_4) = (x_1, x_2)$$
is an isomorphism (linear, one-to-one since the vector is determined by $x_1, x_2$, and onto since $(u,v) = T(u,v,-u,-v)$).
