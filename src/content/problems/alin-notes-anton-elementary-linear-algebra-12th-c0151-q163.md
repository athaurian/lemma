---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q163.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, determine whether the given planes are perpendicular.

11. $3x - y + z - 4 = 0$, $x + 2z = -1$

## Hint

Two planes are perpendicular exactly when their normal vectors are orthogonal.

## Solution

The normals are $\mathbf{n}_1 = (3, -1, 1)$ and $\mathbf{n}_2 = (1, 0, 2)$. Their dot product is

$$3(1) + (-1)(0) + 1(2) = 5 \neq 0,$$

so the normals are not orthogonal and the planes are not perpendicular.
