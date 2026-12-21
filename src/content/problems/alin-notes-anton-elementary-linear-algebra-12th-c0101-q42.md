---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

For each orthogonal projection operator in Table 4 use the standard matrix to compute $T(1, 2, 3)$, and convince yourself that your result makes sense geometrically.

## Hint

Table 4 gives the projections onto the coordinate planes in $R^3$: $(x,y,z) \mapsto (x,y,0)$, $(x,y,z) \mapsto (x,0,z)$, and $(x,y,z) \mapsto (0,y,z)$.

## Solution

Projection onto the $xy$-plane:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}.$$

Projection onto the $xz$-plane:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

Projection onto the $yz$-plane:
$$\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 0 \\ 2 \\ 3 \end{bmatrix}.$$

Each result keeps the two coordinates lying in the target plane and sets the perpendicular coordinate to zero, which is exactly the geometric orthogonal projection.
