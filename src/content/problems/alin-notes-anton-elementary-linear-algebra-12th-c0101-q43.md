---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 43
question_label: "43"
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

For each reflection operator in Table 2 use the standard matrix to compute $T(1, 2, 3)$, and convince yourself that your result makes sense geometrically.

## Hint

Table 2 gives the reflections about the coordinate planes in $R^3$: $(x,y,z) \mapsto (x,y,-z)$, $(x,y,z) \mapsto (x,-y,z)$, and $(x,y,z) \mapsto (-x,y,z)$.

## Solution

Reflection about the $xy$-plane:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ -3 \end{bmatrix}.$$

Reflection about the $xz$-plane:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ -2 \\ 3 \end{bmatrix}.$$

Reflection about the $yz$-plane:
$$\begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} -1 \\ 2 \\ 3 \end{bmatrix}.$$

Each image is the mirror image of $(1,2,3)$ across the corresponding coordinate plane: the coordinate perpendicular to the plane changes sign and the others stay fixed.
