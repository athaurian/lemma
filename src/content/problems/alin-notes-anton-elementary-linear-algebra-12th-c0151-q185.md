---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

33. Show that if $\mathbf{v}$ is orthogonal to both $\mathbf{w}_1$ and $\mathbf{w}_2$, then $\mathbf{v}$ is orthogonal to $k_1\mathbf{w}_1 + k_2\mathbf{w}_2$ for all scalars $k_1$ and $k_2$.

## Hint

Use the linearity of the dot product.

## Solution

If $\mathbf{v}\cdot\mathbf{w}_1 = 0$ and $\mathbf{v}\cdot\mathbf{w}_2 = 0$, then

$$\mathbf{v}\cdot(k_1\mathbf{w}_1 + k_2\mathbf{w}_2) = k_1(\mathbf{v}\cdot\mathbf{w}_1) + k_2(\mathbf{v}\cdot\mathbf{w}_2) = k_1 \cdot 0 + k_2 \cdot 0 = 0.$$

So $\mathbf{v}$ is orthogonal to every linear combination of $\mathbf{w}_1$ and $\mathbf{w}_2$.
