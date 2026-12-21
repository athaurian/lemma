---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q184.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

32. Repeat Exercise 31 for the points $A(3, 0, 2)$, $B(4, 3, 0)$, and $C(8, 1, -1)$.

## Hint

A triangle is right when two of the side vectors have zero dot product.

## Solution

The side vectors at $B$ are

$$\overrightarrow{BA} = A - B = (-1, -3, 2), \qquad \overrightarrow{BC} = C - B = (4, -2, -1).$$

Their dot product is $-4 + 6 - 2 = 0$. So the angle at $B$ is a right angle and $ABC$ is a right triangle.
