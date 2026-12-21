---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q183.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

31. Do the points $A(1, 1, 1)$, $B(-2, 0, 3)$, and $C(-3, -1, 1)$ form the vertices of a right triangle? Explain.

## Hint

A triangle is right when two of the side vectors have zero dot product.

## Solution

The side vectors at $B$ are

$$\overrightarrow{BA} = A - B = (3, 1, -2), \qquad \overrightarrow{BC} = C - B = (-1, -1, -2).$$

Their dot product is $3(-1) + 1(-1) + (-2)(-2) = -3 - 1 + 4 = 0$. So the angle at $B$ is a right angle and $ABC$ is a right triangle.
