---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 36
question_label: "6 Supplementary Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Find a weighted Euclidean inner product on $R^n$ such that the vectors
$$\mathbf{v}_1 = (1, 0, 0, \ldots, 0), \quad \mathbf{v}_2 = (0, \sqrt{2}, 0, \ldots, 0), \quad \mathbf{v}_3 = (0, 0, \sqrt{3}, \ldots, 0), \quad \ldots, \quad \mathbf{v}_n = (0, 0, 0, \ldots, \sqrt{n})$$
form an orthonormal set.

## Hint

For a weighted Euclidean inner product $\langle\mathbf{x}, \mathbf{y}\rangle = w_1x_1y_1 + \cdots + w_nx_ny_n$ with positive weights, each $\mathbf{v}_i$ has a single nonzero entry $\sqrt{i}$ in position $i$.

## Solution

We seek positive weights $w_1, \ldots, w_n$ such that for the inner product
$$\langle\mathbf{x}, \mathbf{y}\rangle = w_1x_1y_1 + w_2x_2y_2 + \cdots + w_nx_ny_n$$
the vectors $\mathbf{v}_i$ are orthonormal. Distinct $\mathbf{v}_i$ have nonzero entries in different positions, so $\langle\mathbf{v}_i, \mathbf{v}_j\rangle = 0$ for $i \neq j$ automatically. For $i = j$,
$$\langle\mathbf{v}_i, \mathbf{v}_i\rangle = w_i(\sqrt{i})^2 = i\,w_i,$$
so we need $w_i = \frac{1}{i}$. Thus
$$\langle\mathbf{x}, \mathbf{y}\rangle = x_1y_1 + \frac{1}{2}x_2y_2 + \frac{1}{3}x_3y_3 + \cdots + \frac{1}{n}x_ny_n$$
is a weighted Euclidean inner product with the required property.
