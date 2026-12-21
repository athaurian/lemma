---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 163
question_label: "5.3 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q163.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3.

12. $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$, $k = 1 + i$

## Hint

Use $\mathbf{u}\cdot\mathbf{v} = u_1\bar{v}_1 + u_2\bar{v}_2 + u_3\bar{v}_3$. Formula (5) is $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^{T}\overline{\mathbf{v}} = \overline{\mathbf{v}}^{T}\mathbf{u}$, and Theorem 5.3.3 gives antisymmetry, distributivity, and the homogeneity rule $k(\mathbf{u}\cdot\mathbf{v}) = (k\mathbf{u})\cdot\mathbf{v}$.

## Solution

By definition,

$$\mathbf{u}\cdot\mathbf{v} = (1 + i)\bar{3} + 4\overline{(-4i)} + 3i\overline{(2 + 3i)} = 3 + 3i + 16i + (9 + 6i) = 12 + 25i.$$

$$\mathbf{u}\cdot\mathbf{w} = (1 + i)\overline{(1 - i)} + 4\overline{(4i)} + 3i\overline{(4 - 5i)} = (1 + i)(1 + i) - 16i + 3i(4 + 5i) = 2i - 16i - 15 + 12i = -15 - 2i.$$

$$\mathbf{v}\cdot\mathbf{w} = 3\overline{(1 - i)} + (-4i)\overline{(4i)} + (2 + 3i)\overline{(4 - 5i)} = 3(1 + i) + 16 + (23 + 22i) = -20 + 25i.$$

Formula (5): $\mathbf{u}^{T}\overline{\mathbf{v}} = (1 + i)(3) + 4(4i) + 3i(2 - 3i) = 12 + 25i$ and $\overline{\mathbf{v}}^{T}\mathbf{u} = 3(1 + i) + 4i(4) + (2 - 3i)(3i) = 12 + 25i$, both equal to $\mathbf{u}\cdot\mathbf{v}$.

(a) $\mathbf{v}\cdot\mathbf{u} = 12 - 25i = \overline{\mathbf{u}\cdot\mathbf{v}}$ (conjugating each term of the sum above).

(b) $\mathbf{v} + \mathbf{w} = (4 - i,\ 0,\ 6 - 2i)$, so $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = (1 + i)(4 + i) + 3i(6 + 2i) = (3 + 5i) + (-6 + 18i) = -3 + 23i$, which equals $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w} = (12 + 25i) + (-15 - 2i) = -3 + 23i$.

(c) $k\mathbf{u} = (1 + i)(1 + i,\ 4,\ 3i) = (2i,\ 4 + 4i,\ -3 + 3i)$, so $(k\mathbf{u})\cdot\mathbf{v} = 2i(3) + (4 + 4i)(4i) + (-3 + 3i)(2 - 3i) = 6i + 16i - 16 + 3 + 15i = -13 + 37i$, which equals $k(\mathbf{u}\cdot\mathbf{v}) = (1 + i)(12 + 25i) = -13 + 37i$.
