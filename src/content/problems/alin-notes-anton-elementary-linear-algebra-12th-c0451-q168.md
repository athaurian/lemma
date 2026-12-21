---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 168
question_label: "8.3 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, find the dimension $n$ of the solution space $W$ of $A\mathbf{x} = \mathbf{0}$, and then construct an isomorphism between $W$ and $\mathbb{R}^{n}$.

$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 2 & 2 & 2 & 2 \\ 3 & 3 & 3 & 3 \end{bmatrix}$$

## Hint

All equations reduce to $x_1+x_2+x_3+x_4 = 0$.

## Solution

The rows are multiples of $(1,1,1,1)$, so the solution space is the hyperplane $x_1+x_2+x_3+x_4 = 0$ and
$$n = 4 - \operatorname{rank}(A) = 4-1 = 3.$$
Solving for $x_4 = -x_1-x_2-x_3$, define
$$T : W \to \mathbb{R}^{3}, \qquad T(x_1, x_2, x_3, x_4) = (x_1, x_2, x_3).$$
It is linear, one-to-one (all four coordinates are recovered from $x_1, x_2, x_3$), and onto (for any $(u,v,w)$ use $(u,v,w,-u-v-w)$), hence an isomorphism.
