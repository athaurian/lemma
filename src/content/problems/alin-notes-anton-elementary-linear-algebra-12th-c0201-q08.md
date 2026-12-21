---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files: []
has_diagram: false
---

## Problem

Use the given equation of a line to find a point on the line and a vector parallel to the line.

$$\mathbf{x} = (1 - t)(0, -5, 1)$$

## Hint

Expand the right side and collect the constant part and the part multiplied by $t$.

## Solution

Expanding,
$$\mathbf{x} = (0, -5, 1) + t(0, 5, -1).$$
So a point on the line is $(0, -5, 1)$ and a vector parallel to it is $\mathbf{v} = (0, 5, -1)$.
