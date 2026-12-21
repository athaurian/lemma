---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 65
question_label: "7.1 Exercise 16"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. Repeat Exercise 15 for a rotation of $\theta = 3\pi/4$ counterclockwise about the $x$-axis (looking along the positive $x$-axis toward the origin).

## Hint

The $x$-axis is fixed, and the $yz$-block is $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ with $\theta = 3\pi/4$. Use the transpose for the inverse direction.

## Solution

Rotation of the axes about the $x$-axis gives
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -\sqrt{2}/2 & \sqrt{2}/2 \\ 0 & -\sqrt{2}/2 & -\sqrt{2}/2 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}.$$

**a.** For $(x, y, z) = (-1, 2, 5)$,
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} -1 \\ -\sqrt{2}+5\sqrt{2}/2 \\ -\sqrt{2}-5\sqrt{2}/2 \end{bmatrix} = \begin{bmatrix} -1 \\ 3\sqrt{2}/2 \\ -7\sqrt{2}/2 \end{bmatrix}.$$

**b.** For $(x', y', z') = (1, 6, -3)$,
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -\sqrt{2}/2 & -\sqrt{2}/2 \\ 0 & \sqrt{2}/2 & -\sqrt{2}/2 \end{bmatrix}\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} 1 \\ -3\sqrt{2}/2 \\ 9\sqrt{2}/2 \end{bmatrix}.$$
