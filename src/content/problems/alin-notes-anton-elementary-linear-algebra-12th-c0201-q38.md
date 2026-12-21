---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 38
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Use the cross product to find a vector that is orthogonal to both $\mathbf{u}$ and $\mathbf{v}$.

$$\mathbf{u} = (1, 1, -2), \qquad \mathbf{v} = (2, -1, 2)$$

## Hint

The cross product $\mathbf{u} \times \mathbf{v}$ is orthogonal to both factors.

## Solution

$$\mathbf{u} \times \mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & 1 & -2 \\ 2 & -1 & 2 \end{vmatrix} = (1 \cdot 2 - (-2)(-1),\ (-2) \cdot 2 - 1 \cdot 2,\ 1 \cdot (-1) - 1 \cdot 2) = (0, -6, -3).$$
Check: $(0, -6, -3) \cdot (1, 1, -2) = -6 + 6 = 0$ and $(0, -6, -3) \cdot (2, -1, 2) = 6 - 6 = 0$.
