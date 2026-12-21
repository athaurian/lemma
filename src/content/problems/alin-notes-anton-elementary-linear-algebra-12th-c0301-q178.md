---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 178
question_label: "5.3 Exercise 27"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q178.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find all complex scalars $k$, if any, for which $\mathbf{u}$ and $\mathbf{v}$ are orthogonal in $\mathbb{C}^3$.

a. $\mathbf{u} = (2i,\ i,\ 3i)$, $\mathbf{v} = (i,\ 6i,\ k)$

b. $\mathbf{u} = (k,\ k,\ 1 + i)$, $\mathbf{v} = (1,\ -1,\ 1 - i)$

## Hint

Two vectors are orthogonal when their complex dot product $\mathbf{u}\cdot\mathbf{v} = u_1\bar{v}_1 + u_2\bar{v}_2 + u_3\bar{v}_3$ equals zero. Solve the resulting equation for $k$.

## Solution

a. Computing the dot product,

$$\mathbf{u}\cdot\mathbf{v} = 2i\bar{i} + i\overline{(6i)} + 3i\bar{k} = 2i(-i) + i(-6i) + 3i\bar{k} = 2 + 6 + 3i\bar{k} = 8 + 3i\bar{k}.$$

Setting this equal to zero gives $\bar{k} = -8/(3i) = 8i/3$, so $k = \overline{8i/3} = -8i/3$.

b. Computing the dot product,

$$\mathbf{u}\cdot\mathbf{v} = k(1) + k(-1) + (1 + i)\overline{(1 - i)} = k - k + (1 + i)^2 = 2i.$$

This is never zero, so no complex scalar $k$ makes the vectors orthogonal.
