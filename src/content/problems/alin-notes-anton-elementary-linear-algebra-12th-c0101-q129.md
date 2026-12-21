---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

Consider an open economy with consumption matrix
$$C = \begin{bmatrix} c_{11} & c_{12} \\ c_{21} & 0 \end{bmatrix}.$$
Show that the Leontief equation $\mathbf{x} - C\mathbf{x} = \mathbf{d}$ has a unique solution for every demand vector $\mathbf{d}$ if $c_{21}c_{12} < 1 - c_{11}$.

## Hint

The equation $\mathbf{x} - C\mathbf{x} = \mathbf{d}$ has a unique solution for every $\mathbf{d}$ exactly when $I - C$ is invertible, that is, when its determinant is nonzero.

## Solution

Write the Leontief equation as $(I - C)\mathbf{x} = \mathbf{d}$. Here
$$I - C = \begin{bmatrix} 1 - c_{11} & -c_{12} \\ -c_{21} & 1 \end{bmatrix},$$
so
$$\det(I - C) = (1 - c_{11})(1) - (-c_{12})(-c_{21}) = 1 - c_{11} - c_{12}c_{21}.$$
If $c_{21}c_{12} < 1 - c_{11}$, then $\det(I - C) > 0$, in particular $\det(I - C) \neq 0$, so $I - C$ is invertible. Hence for every demand vector $\mathbf{d}$,
$$\mathbf{x} = (I - C)^{-1}\mathbf{d}$$
is the unique solution.
