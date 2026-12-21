---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 30
question_label: "6 Supplementary Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Prove: If $\langle\mathbf{u}, \mathbf{v}\rangle$ is the Euclidean inner product on $R^n$, and if $A$ is an $n \times n$ matrix, then
$$\langle\mathbf{u}, A\mathbf{v}\rangle = \langle A^T\mathbf{u}, \mathbf{v}\rangle$$
[Hint: Use the fact that $\langle\mathbf{u}, \mathbf{v}\rangle = \mathbf{u} \cdot \mathbf{v} = \mathbf{v}^T\mathbf{u}$.]

## Hint

Write both sides as matrix products and use $(A\mathbf{v})^T = \mathbf{v}^TA^T$.

## Solution

By the hint, $\langle\mathbf{u}, A\mathbf{v}\rangle = (A\mathbf{v})^T\mathbf{u}$. Since $(A\mathbf{v})^T = \mathbf{v}^TA^T$,
$$\langle\mathbf{u}, A\mathbf{v}\rangle = \mathbf{v}^TA^T\mathbf{u} = (A^T\mathbf{u})^T\mathbf{v} = (A^T\mathbf{u})\cdot\mathbf{v} = \langle A^T\mathbf{u}, \mathbf{v}\rangle.$$
