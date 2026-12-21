---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files: []
has_diagram: false
---

## Problem

Find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

$$x_1 + 3x_2 - 4x_3 = 0, \qquad x_1 + 2x_2 + 3x_3 = 0$$

## Hint

Subtract the second equation from the first to eliminate $x_1$.

## Solution

Subtracting the second equation from the first gives $x_2 - 7x_3 = 0$, so $x_2 = 7t$ and $x_3 = t$. Then $x_1 = -3x_2 + 4x_3 = -21t + 4t = -17t$. Hence
$$\mathbf{x} = t(-17, 7, 1).$$
Check: $(1, 3, -4) \cdot (-17, 7, 1) = -17 + 21 - 4 = 0$ and $(1, 2, 3) \cdot (-17, 7, 1) = -17 + 14 + 3 = 0$.
