---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q179.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find the distance between the given parallel planes.

27. $2x - y - z = 5$ and $-4x + 2y + 2z = 12$

## Hint

Find one point in one plane and use the point-plane distance formula to the other plane.

## Solution

The planes are parallel because $(-4, 2, 2) = -2(2, -1, -1)$. The point $(3, 1, 0)$ lies in the first plane, since $6 - 1 - 0 = 5$. Its distance to $-4x + 2y + 2z - 12 = 0$ is

$$D = \frac{|-12 + 2 + 0 - 12|}{\sqrt{16 + 4 + 4}} = \frac{22}{\sqrt{24}} = \frac{11}{\sqrt{6}}.$$
