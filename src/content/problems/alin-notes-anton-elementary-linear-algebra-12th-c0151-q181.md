---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q181.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

29. Find a unit vector that is orthogonal to both $\mathbf{u} = (1, 0, 1)$ and $\mathbf{v} = (0, 1, 1)$.

## Hint

The cross product $\mathbf{u} \times \mathbf{v}$ is orthogonal to both, then normalize it.

## Solution

$$\mathbf{u} \times \mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{vmatrix} = (0 \cdot 1 - 1 \cdot 1)\mathbf{i} - (1 \cdot 1 - 1 \cdot 0)\mathbf{j} + (1 \cdot 1 - 0 \cdot 0)\mathbf{k} = (-1, -1, 1).$$

Its norm is $\sqrt{3}$, so the unit vector is

$$\frac{1}{\sqrt{3}}(-1, -1, 1) = \left(-\frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right).$$

Check: its dot product with $(1,0,1)$ is $\frac{-1+1}{\sqrt3} = 0$ and with $(0,1,1)$ is $\frac{-1+1}{\sqrt3} = 0$.
