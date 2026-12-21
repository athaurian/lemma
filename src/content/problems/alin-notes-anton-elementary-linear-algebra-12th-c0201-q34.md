---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 34
question_label: "4"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Use Lagrange's identity to rewrite the expression using only dot products and scalar multiplications, and then confirm your result by evaluating both sides of the identity.

$$\|\mathbf{v} \times \mathbf{u}\|^2$$

## Hint

Lagrange's identity states $\|\mathbf{x} \times \mathbf{y}\|^2 = \|\mathbf{x}\|^2\|\mathbf{y}\|^2 - (\mathbf{x} \cdot \mathbf{y})^2$.

## Solution

With $\mathbf{v} = (0, 2, -3)$ and $\mathbf{u} = (3, 2, -1)$,
$$\|\mathbf{v} \times \mathbf{u}\|^2 = \|\mathbf{v}\|^2\|\mathbf{u}\|^2 - (\mathbf{v} \cdot \mathbf{u})^2 = (13)(14) - 7^2 = 182 - 49 = 133.$$
Directly, $\mathbf{v} \times \mathbf{u} = (4, -9, -6)$ and $16 + 81 + 36 = 133$, as expected.
