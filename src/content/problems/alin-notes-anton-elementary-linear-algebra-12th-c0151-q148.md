---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

34. Prove parts $(a)$ and $(c)$ of Theorem 3.2.3.

## Hint

Expand both sides in components.

## Solution

(a) $\mathbf{0}\cdot\mathbf{v} = 0v_1 + \cdots + 0v_n = 0$, and by symmetry $\mathbf{v}\cdot\mathbf{0} = 0$.

(c) With $\mathbf{u} = (u_1, \ldots, u_n)$, $\mathbf{v} = (v_1, \ldots, v_n)$, and $\mathbf{w} = (w_1, \ldots, w_n)$,

$$\mathbf{u}\cdot(\mathbf{v} - \mathbf{w}) = \sum_{i=1}^{n} u_i(v_i - w_i) = \sum_{i=1}^{n} u_i v_i - \sum_{i=1}^{n} u_i w_i = \mathbf{u}\cdot\mathbf{v} - \mathbf{u}\cdot\mathbf{w}.$$
