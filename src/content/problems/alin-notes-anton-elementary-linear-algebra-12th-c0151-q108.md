---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

28. If the sum of three vectors in $R^3$ is zero, must they lie in the same plane? Explain.

## Hint

Write the third vector in terms of the other two.

## Solution

Yes. If $\mathbf{u} + \mathbf{v} + \mathbf{w} = \mathbf{0}$, then $\mathbf{w} = -\mathbf{u} - \mathbf{v}$. Every vector of the form $a\mathbf{u} + b\mathbf{v}$ lies in the plane spanned by $\mathbf{u}$ and $\mathbf{v}$ (when they are noncollinear, this is a plane through the origin, and when they are collinear all three vectors lie on a line, which is contained in many planes). Since $\mathbf{w}$ is such a combination, all three vectors lie in one plane. They are in fact the sides of a triangle when placed tip to tail.
