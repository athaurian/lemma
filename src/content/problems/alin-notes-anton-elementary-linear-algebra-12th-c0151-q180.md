---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q180.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find the distance between the given parallel planes.

28. $2x - y + z = 1$ and $2x - y + z = -1$

## Hint

Find one point in one plane and use the point-plane distance formula to the other plane.

## Solution

The point $(1, 1, 0)$ lies in the first plane, since $2 - 1 + 0 = 1$. Its distance to $2x - y + z + 1 = 0$ is

$$D = \frac{|2 - 1 + 0 + 1|}{\sqrt{4 + 1 + 1}} = \frac{2}{\sqrt{6}} = \frac{\sqrt{6}}{3}.$$
