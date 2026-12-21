---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q162.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, determine whether the given planes are parallel.

10. $(-4, 1, 2) \cdot (x, y, z) = 0$ and $(8, -2, -4) \cdot (x, y, z) = 0$

## Hint

The coefficient vector in each dot product is a normal vector.

## Solution

The normals are $\mathbf{n}_1 = (-4, 1, 2)$ and $\mathbf{n}_2 = (8, -2, -4) = -2(-4, 1, 2)$. Since $\mathbf{n}_2 = -2\mathbf{n}_1$, the normals are parallel and so are the planes. In fact both planes pass through the origin, so they are the same plane.
