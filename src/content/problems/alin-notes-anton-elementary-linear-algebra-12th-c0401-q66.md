---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 66
question_label: "7.1 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

17. Repeat Exercise 15 for a rotation of $\theta = \pi/3$ counterclockwise about the $y$-axis (looking along the positive $y$-axis toward the origin).

## Hint

The $y$-axis is fixed, and the $zx$-block is $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ with $\theta = \pi/3$, acting on $(z, x)$. Transpose the matrix for the inverse direction.

## Solution

Rotation of the axes about the $y$-axis gives
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} 1/2 & 0 & -\sqrt{3}/2 \\ 0 & 1 & 0 \\ \sqrt{3}/2 & 0 & 1/2 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}.$$

**a.** For $(x, y, z) = (-1, 2, 5)$,
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} -1/2-5\sqrt{3}/2 \\ 2 \\ -\sqrt{3}/2+5/2 \end{bmatrix}.$$

**b.** For $(x', y', z') = (1, 6, -3)$,
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 1/2 & 0 & \sqrt{3}/2 \\ 0 & 1 & 0 \\ -\sqrt{3}/2 & 0 & 1/2 \end{bmatrix}\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} 1/2-3\sqrt{3}/2 \\ 6 \\ -\sqrt{3}/2-3/2 \end{bmatrix}.$$
