---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 8
question_label: "8"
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

(a) A rotation about the origin of $60^{\circ}$, followed by an orthogonal projection onto the $x$-axis, followed by a reflection about the line $y = x$.
(b) An orthogonal projection onto the $x$-axis, followed by a rotation about the origin of $45^{\circ}$, followed by a reflection about the $y$-axis.
(c) A rotation about the origin of $15^{\circ}$, followed by a rotation about the origin of $105^{\circ}$, followed by a rotation about the origin of $60^{\circ}$.

## Hint

Multiply the standard matrices in reverse order of the operations: for $T_1$ first, $T_2$ second, $T_3$ third, the matrix is $[T_3][T_2][T_1]$.

## Solution

(a) With $P_x = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $F = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, and $R_{60^{\circ}} = \begin{bmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}$:
$$FP_xR_{60^{\circ}} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ \frac{1}{2} & -\frac{\sqrt{3}}{2} \end{bmatrix}.$$

(b) With $F_y = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ and $R_{45^{\circ}} = \frac{\sqrt{2}}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$:
$$F_yR_{45^{\circ}}P_x = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\frac{\sqrt{2}}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = \frac{\sqrt{2}}{2}\begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix}.$$

(c) The rotations compose to a rotation through $15^{\circ} + 105^{\circ} + 60^{\circ} = 180^{\circ}$:
$$R_{60^{\circ}}R_{105^{\circ}}R_{15^{\circ}} = R_{180^{\circ}} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}.$$
