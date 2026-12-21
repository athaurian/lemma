---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 165
question_label: "5.3 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q165.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Compute $(i\mathbf{u}\cdot\mathbf{w}) + (\|\mathbf{u}\|\mathbf{v})\cdot\mathbf{u}$ for the vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in Exercise 12.

## Hint

Multiply the vectors first, then take the dot products. The norm of $\mathbf{u}$ is $\sqrt{\mathbf{u}\cdot\mathbf{u}}$, and $(\|\mathbf{u}\|\mathbf{v})\cdot\mathbf{u} = \|\mathbf{u}\|\,(\mathbf{v}\cdot\mathbf{u})$.

## Solution

From Exercise 12, $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, and $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$, with $\mathbf{v}\cdot\mathbf{u} = 12 - 25i$.

First, $i\mathbf{u} = (-1 + i,\ 4i,\ -3)$, so

$$i\mathbf{u}\cdot\mathbf{w} = (-1 + i)\overline{(1 - i)} + 4i\overline{(4i)} + (-3)\overline{(4 - 5i)} = (-1 + i)(1 + i) + 16 - 12 - 15i = 2 - 15i.$$

Next, $\|\mathbf{u}\|^2 = |1 + i|^2 + |4|^2 + |3i|^2 = 2 + 16 + 9 = 27$, so $\|\mathbf{u}\| = 3\sqrt{3}$, and

$$(\|\mathbf{u}\|\mathbf{v})\cdot\mathbf{u} = \|\mathbf{u}\|\,(\mathbf{v}\cdot\mathbf{u}) = 3\sqrt{3}(12 - 25i) = 36\sqrt{3} - 75\sqrt{3}\,i.$$

Adding,

$$(i\mathbf{u}\cdot\mathbf{w}) + (\|\mathbf{u}\|\mathbf{v})\cdot\mathbf{u} = (2 + 36\sqrt{3}) - (15 + 75\sqrt{3})i.$$
