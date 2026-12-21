---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files: []
has_diagram: false
---

## Problem

Find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

$$x_1 + 3x_2 - 4x_3 = 0, \qquad 2x_1 + 6x_2 - 8x_3 = 0$$

## Hint

The two equations are multiples of one another, so the solution is a plane. The dot product of each row with a solution vector should vanish.

## Solution

The second equation is twice the first, so the system reduces to $x_1 + 3x_2 - 4x_3 = 0$. Setting $x_2 = s$ and $x_3 = t$ gives $x_1 = -3s + 4t$, hence
$$\mathbf{x} = (-3s + 4t, s, t).$$
For each row $\mathbf{r}$ (both are multiples of $(1, 3, -4)$),
$$(1, 3, -4) \cdot (-3s + 4t, s, t) = -3s + 4t + 3s - 4t = 0,$$
so the rows are orthogonal to every solution vector.
