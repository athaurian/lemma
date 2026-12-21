---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 67
question_label: "7.1 Exercise 18"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q67.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. A rectangular $x'y'z'$-coordinate system is obtained by rotating an $xyz$-coordinate system counterclockwise about the $y$-axis through an angle $\theta$ (looking along the positive $y$-axis toward the origin). Find a matrix $A$ such that
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = A \begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
where $(x, y, z)$ and $(x', y', z')$ are the coordinates of the same point in the $xyz$- and $x'y'z'$-systems, respectively.

## Hint

Express the new basis vectors $e_{x'}$ and $e_{z'}$ in the old basis, then project a point onto them. The $y$-coordinate is unchanged.

## Solution

Looking along the positive $y$-axis toward the origin, a counterclockwise rotation of the axes by $\theta$ gives
$$e_{x'} = \cos\theta\, e_x - \sin\theta\, e_z, \qquad e_{z'} = \sin\theta\, e_x + \cos\theta\, e_z.$$
For a point $p = x e_x + y e_y + z e_z$ its new coordinates are the projections onto these unit vectors:
$$x' = p\cdot e_{x'} = x\cos\theta - z\sin\theta, \qquad y' = y, \qquad z' = p\cdot e_{z'} = x\sin\theta + z\cos\theta.$$
Hence
$$A = \begin{bmatrix} \cos\theta & 0 & -\sin\theta \\ 0 & 1 & 0 \\ \sin\theta & 0 & \cos\theta \end{bmatrix}.$$
