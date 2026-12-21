---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 50
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q50.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ lie in the same plane when positioned so that their initial points coincide.

$$\mathbf{u} = (5, -2, 1), \quad \mathbf{v} = (4, -1, 1), \quad \mathbf{w} = (1, -1, 0)$$

## Hint

The three vectors are coplanar exactly when the scalar triple product $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$ is zero.

## Solution

$$\mathbf{v} \times \mathbf{w} = ((-1) \cdot 0 - 1 \cdot (-1),\ 1 \cdot 1 - 4 \cdot 0,\ 4 \cdot (-1) - (-1) \cdot 1) = (1, 1, -3),$$
so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = 5(1) + (-2)(1) + 1(-3) = 5 - 2 - 3 = 0$. The vectors lie in the same plane.
