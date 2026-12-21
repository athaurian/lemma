---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q94.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Find the standard matrix for the linear operator on $R^2$ that performs a counterclockwise rotation of $47^{\circ}$ about the origin, followed by a reflection about the $y$-axis, followed by a counterclockwise rotation of $33^{\circ}$ about the origin.

(b) Find the image of the point $(1, 1)$ under the operator in part (a).

## Hint

If the operations are performed in the order $T_1$, $T_2$, $T_3$, the standard matrix is $[T_3][T_2][T_1]$.

## Solution

(a) The standard matrix is
$$M = R_{33^{\circ}}F_yR_{47^{\circ}},$$
where $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ and $F_y = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. Using the angle-sum identities this simplifies to
$$M = \begin{bmatrix} -\cos 14^{\circ} & \sin 14^{\circ} \\ \sin 14^{\circ} & \cos 14^{\circ} \end{bmatrix} \approx \begin{bmatrix} -0.9703 & 0.2419 \\ 0.2419 & 0.9703 \end{bmatrix},$$
which is a reflection about the line through the origin at angle $7^{\circ}$.

(b)
$$M\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} -\cos 14^{\circ} + \sin 14^{\circ} \\ \sin 14^{\circ} + \cos 14^{\circ} \end{bmatrix} \approx \begin{bmatrix} -0.7284 \\ 1.2122 \end{bmatrix}.$$
