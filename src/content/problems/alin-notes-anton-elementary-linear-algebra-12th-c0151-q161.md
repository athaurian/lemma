---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q161.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, determine whether the given planes are parallel.

9. $2y = 8x - 4z + 5$ and $x = \frac{1}{2}z + \frac{1}{4}y$

## Hint

Rewrite each equation in the form $ax + by + cz + d = 0$ and compare the normal vectors.

## Solution

The first plane is $8x - 2y - 4z + 5 = 0$, with normal $\mathbf{n}_1 = (8, -2, -4)$. The second is $x - \frac{1}{4}y - \frac{1}{2}z = 0$, with normal $\mathbf{n}_2 = \left(1, -\frac{1}{4}, -\frac{1}{2}\right)$.

Since $\mathbf{n}_1 = 8\mathbf{n}_2$, the normals are parallel, so the planes are parallel.
