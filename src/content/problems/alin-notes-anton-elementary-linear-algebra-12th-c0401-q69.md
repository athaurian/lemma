---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 69
question_label: "7.1 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q69.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. A rectangular $x''y''z''$-coordinate system is obtained by first rotating a rectangular $xyz$-coordinate system $60^\circ$ counterclockwise about the $z$-axis (looking down the positive $z$-axis) to obtain an $x'y'z'$-coordinate system, and then rotating the $x'y'z'$-coordinate system $45^\circ$ counterclockwise about the $y'$-axis (looking along the positive $y'$-axis toward the origin). Find a matrix $A$ such that
$$\begin{bmatrix} x'' \\ y'' \\ z'' \end{bmatrix} = A \begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
where $(x, y, z)$ and $(x'', y'', z'')$ are the $xyz$- and $x''y''z''$-coordinates of the same point.

## Hint

The first rotation is about $z$ by $60^\circ$, the second is about $y'$ by $45^\circ$. Compose the two coordinate-change matrices in the order the coordinates are transformed.

## Solution

The first change is the $z$-rotation by $60^\circ$,
$$A_1 = \begin{bmatrix} 1/2 & \sqrt{3}/2 & 0 \\ -\sqrt{3}/2 & 1/2 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
and the second is the $y'$-rotation by $45^\circ$,
$$A_2 = \begin{bmatrix} \sqrt{2}/2 & 0 & -\sqrt{2}/2 \\ 0 & 1 & 0 \\ \sqrt{2}/2 & 0 & \sqrt{2}/2 \end{bmatrix}.$$
Since the second change is applied after the first,
$$A = A_2 A_1 = \begin{bmatrix} \sqrt{2}/4 & \sqrt{6}/4 & -\sqrt{2}/2 \\ -\sqrt{3}/2 & 1/2 & 0 \\ \sqrt{2}/4 & \sqrt{6}/4 & \sqrt{2}/2 \end{bmatrix}.$$
