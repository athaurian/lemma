---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

Find the matrix for a shear in the $x$-direction that transforms the triangle with vertices $(0, 0), (2, 1)$, and $(3, 0)$ into a right triangle with the right angle at the origin.

## Hint

The shear is $(x, y) \mapsto (x + ky, y)$. The right angle is at the origin, so the images of $(2, 1)$ and $(3, 0)$ must be perpendicular.

## Solution

Under $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$, the vertices map to

$$(0, 0), \quad (2 + k, 1), \quad (3, 0).$$

The right angle at the origin means the two image vectors are orthogonal:

$$(2 + k, 1) \cdot (3, 0) = 3(2 + k) = 0 \implies k = -2.$$

Hence the shear matrix is

$$\begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix},$$

which maps the triangle to the right triangle with vertices $(0, 0), (0, 1), (3, 0)$.
