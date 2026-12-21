---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 162
question_label: "5.3 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q162.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3.

11. $\mathbf{u} = (i,\ 2i,\ 3)$, $\mathbf{v} = (4,\ -2i,\ 1 + i)$, $\mathbf{w} = (2 - i,\ 2i,\ 5 + 3i)$, $k = 2i$

## Hint

Use $\mathbf{u}\cdot\mathbf{v} = u_1\bar{v}_1 + u_2\bar{v}_2 + u_3\bar{v}_3$. Formula (5) is $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^{T}\overline{\mathbf{v}} = \overline{\mathbf{v}}^{T}\mathbf{u}$, and Theorem 5.3.3 gives antisymmetry, distributivity, and the homogeneity rule $k(\mathbf{u}\cdot\mathbf{v}) = (k\mathbf{u})\cdot\mathbf{v}$.

## Solution

By definition,

$$\mathbf{u}\cdot\mathbf{v} = i\bar{4} + 2i\overline{(-2i)} + 3\overline{(1 + i)} = 4i + 2i(2i) + 3(1 - i) = 4i - 4 + 3 - 3i = -1 + i.$$

$$\mathbf{u}\cdot\mathbf{w} = i\overline{(2 - i)} + 2i\overline{(2i)} + 3\overline{(5 + 3i)} = i(2 + i) + 2i(-2i) + 3(5 - 3i) = (2i - 1) + 4 + 15 - 9i = 18 - 7i.$$

$$\mathbf{v}\cdot\mathbf{w} = 4\overline{(2 - i)} + (-2i)\overline{(2i)} + (1 + i)\overline{(5 + 3i)} = 4(2 + i) + (-2i)(-2i) + (1 + i)(5 - 3i) = (8 + 4i) - 4 + (8 + 2i) = 12 + 6i.$$

Formula (5): $\mathbf{u}^{T}\overline{\mathbf{v}} = i(4) + 2i(2i) + 3(1 - i) = -1 + i$ and $\overline{\mathbf{v}}^{T}\mathbf{u} = 4(i) + 2i(2i) + (1 - i)(3) = -1 + i$, both equal to $\mathbf{u}\cdot\mathbf{v}$.

(a) $\mathbf{v}\cdot\mathbf{u} = 4\bar{i} + (-2i)\overline{(2i)} + (1 + i)\bar{3} = -4i + 4i^2 + 3 + 3i = -1 - i = \overline{\mathbf{u}\cdot\mathbf{v}}$.

(b) $\mathbf{v} + \mathbf{w} = (6 - i,\ 0,\ 6 + 4i)$, so $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = i(6 + i) + 2i(0) + 3(6 - 4i) = 17 - 6i$, which equals $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w} = (-1 + i) + (18 - 7i) = 17 - 6i$.

(c) $k\mathbf{u} = 2i(i,\ 2i,\ 3) = (-2,\ -4,\ 6i)$, so $(k\mathbf{u})\cdot\mathbf{v} = -2(4) + (-4)(2i) + 6i(1 - i) = -8 - 8i + 6i + 6 = -2 - 2i$, which equals $k(\mathbf{u}\cdot\mathbf{v}) = 2i(-1 + i) = -2 - 2i$.
