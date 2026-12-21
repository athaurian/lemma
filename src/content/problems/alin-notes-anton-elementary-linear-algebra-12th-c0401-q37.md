---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 37
question_label: "6 Supplementary Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

9. Is there a weighted Euclidean inner product on $R^2$ for which the vectors $(1, 2)$ and $(3, -1)$ form an orthonormal set? Justify your answer.

## Hint

A weighted Euclidean inner product on $R^2$ has the form $\langle\mathbf{x}, \mathbf{y}\rangle = w_1x_1y_1 + w_2x_2y_2$ with $w_1, w_2 > 0$. Write the three conditions (two unit vectors, orthogonal) and check whether they can hold at once.

## Solution

Let the inner product be $\langle\mathbf{x}, \mathbf{y}\rangle = w_1x_1y_1 + w_2x_2y_2$ with $w_1, w_2 > 0$. For $(1,2)$ and $(3,-1)$ to be orthonormal we would need
$$\langle(1,2), (1,2)\rangle = w_1 + 4w_2 = 1,$$
$$\langle(3,-1), (3,-1)\rangle = 9w_1 + w_2 = 1,$$
$$\langle(1,2), (3,-1)\rangle = 3w_1 - 2w_2 = 0.$$
The first and third equations give $w_1 = \frac{1}{7}$ and $w_2 = \frac{3}{14}$, but then $9w_1 + w_2 = \frac{9}{7} + \frac{3}{14} = \frac{3}{2} \neq 1$. The first two equations give $w_1 = \frac{3}{35}$ and $w_2 = \frac{8}{35}$, but then $3w_1 - 2w_2 = -\frac{1}{5} \neq 0$. The system has no solution, so no such weighted Euclidean inner product exists.
