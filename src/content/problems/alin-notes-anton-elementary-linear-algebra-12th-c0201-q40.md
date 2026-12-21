---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 40
question_label: "10"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the parallelogram determined by the given vectors $\mathbf{u}$ and $\mathbf{v}$.

$$\mathbf{u} = (3, -1, 4), \qquad \mathbf{v} = (6, -2, 8)$$

## Hint

The area of the parallelogram is $\|\mathbf{u} \times \mathbf{v}\|$.

## Solution

$$\mathbf{u} \times \mathbf{v} = ((-1) \cdot 8 - 4 \cdot (-2),\ 4 \cdot 6 - 3 \cdot 8,\ 3 \cdot (-2) - (-1) \cdot 6) = (0, 0, 0).$$
Since $\mathbf{v} = 2\mathbf{u}$ the vectors are parallel, so the parallelogram is degenerate and its area is $0$.
