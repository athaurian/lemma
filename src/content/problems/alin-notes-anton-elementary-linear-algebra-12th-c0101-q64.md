---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 110)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the stated composition in $R^2$.

(a) A rotation of $90^{\circ}$, followed by a reflection about the line $y = x$.
(b) An orthogonal projection onto the $y$-axis, followed by a $45^{\circ}$ rotation about the origin.
(c) A reflection about the $x$-axis, followed by a rotation about the origin of $60^{\circ}$.

## Hint

If $T_1$ is performed first and $T_2$ second, the composition has standard matrix $[T_2][T_1]$.

## Solution

(a) The reflection matrix is $F = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and the rotation matrix is $R_{90^{\circ}} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, so
$$FR_{90^{\circ}} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

(b) The projection is $P = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ and $R_{45^{\circ}} = \frac{\sqrt{2}}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, so
$$R_{45^{\circ}}P = \frac{\sqrt{2}}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = \frac{\sqrt{2}}{2}\begin{bmatrix} 0 & -1 \\ 0 & 1 \end{bmatrix}.$$

(c) The reflection is $F_x = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ and $R_{60^{\circ}} = \begin{bmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}$, so
$$R_{60^{\circ}}F_x = \begin{bmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{bmatrix}.$$
