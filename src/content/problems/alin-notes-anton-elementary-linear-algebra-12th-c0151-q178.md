---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q178.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, find the distance between the point and the plane.

26. $(-1, -1, 2)$; $2x + 5y - 6z = 4$

## Hint

In $R^3$ the distance from $(x_0, y_0, z_0)$ to $ax + by + cz + d = 0$ is $D = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$.

## Solution

Write the plane as $2x + 5y - 6z - 4 = 0$. Then

$$D = \frac{|2(-1) + 5(-1) - 6(2) - 4|}{\sqrt{4 + 25 + 36}} = \frac{|-23|}{\sqrt{65}} = \frac{23}{\sqrt{65}}.$$
