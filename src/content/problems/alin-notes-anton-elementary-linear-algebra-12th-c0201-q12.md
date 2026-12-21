---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations of the plane that contains the given point and is parallel to the two vectors.

Point: $(0, 5, -4)$; vectors: $\mathbf{v}_1 = (0, 0, -5)$ and $\mathbf{v}_2 = (1, -3, -2)$

## Hint

A plane through $\mathbf{x}_0$ parallel to $\mathbf{v}_1$ and $\mathbf{v}_2$ is $\mathbf{x} = \mathbf{x}_0 + t_1\mathbf{v}_1 + t_2\mathbf{v}_2$.

## Solution

Vector equation:
$$(x, y, z) = (0, 5, -4) + t_1(0, 0, -5) + t_2(1, -3, -2)$$
Parametric equations:
$$x = t_2, \quad y = 5 - 3t_2, \quad z = -4 - 5t_1 - 2t_2.$$
