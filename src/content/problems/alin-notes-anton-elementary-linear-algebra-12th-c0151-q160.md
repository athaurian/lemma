---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q160.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, determine whether the given planes are parallel.

8. $x - 4y - 3z - 2 = 0$ and $3x - 12y - 9z - 7 = 0$

## Hint

Planes are parallel exactly when their normal vectors are parallel.

## Solution

The normals are $\mathbf{n}_1 = (1, -4, -3)$ and $\mathbf{n}_2 = (3, -12, -9) = 3(1, -4, -3)$. Since $\mathbf{n}_2 = 3\mathbf{n}_1$, the normals are parallel and the planes are parallel.

They are not the same plane, since multiplying $x - 4y - 3z - 2 = 0$ by 3 gives $3x - 12y - 9z - 6 = 0$, not $-7 = 0$.
