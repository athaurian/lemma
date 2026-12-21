---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 64
question_label: "7.1 Exercise 15"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

15. Consider the rectangular $x'y'z'$-coordinate system obtained by rotating a rectangular $xyz$-coordinate system counterclockwise about the $z$-axis (looking down the $z$-axis) through the angle $\theta = \pi/4$.

a. Find the $x'y'z'$-coordinates of the point whose $xyz$-coordinates are $(-1, 2, 5)$.

b. Find the $xyz$-coordinates of the point whose $x'y'z'$-coordinates are $(1, 6, -3)$.

## Hint

The $z$-axis is fixed, and the $xy$-block of the coordinate-change matrix is $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ with $\theta = \pi/4$. Invert by transposing.

## Solution

Rotation of the axes about the $z$-axis gives
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} \sqrt{2}/2 & \sqrt{2}/2 & 0 \\ -\sqrt{2}/2 & \sqrt{2}/2 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}.$$

**a.** For $(x, y, z) = (-1, 2, 5)$,
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} -\sqrt{2}/2+\sqrt{2} \\ \sqrt{2}/2+\sqrt{2} \\ 5 \end{bmatrix} = \begin{bmatrix} \sqrt{2}/2 \\ 3\sqrt{2}/2 \\ 5 \end{bmatrix}.$$

**b.** For $(x', y', z') = (1, 6, -3)$,
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} \sqrt{2}/2 & -\sqrt{2}/2 & 0 \\ \sqrt{2}/2 & \sqrt{2}/2 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} -5\sqrt{2}/2 \\ 7\sqrt{2}/2 \\ -3 \end{bmatrix}.$$
