---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 62
question_label: "7.1 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

13. Consider the rectangular $x'y'$-coordinate system obtained by rotating a rectangular $xy$-coordinate system counterclockwise through the angle $\theta = \pi/3$.

a. Find the $x'y'$-coordinates of the point whose $xy$-coordinates are $(-2, 6)$.

b. Find the $xy$-coordinates of the point whose $x'y'$-coordinates are $(5, 2)$.

## Hint

Rotating the axes counterclockwise by $\theta$ gives $\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}$. For part (b) invert this matrix, which is orthogonal.

## Solution

The coordinate change is
$$\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$
With $\theta = \pi/3$,
$$\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} 1/2 & \sqrt{3}/2 \\ -\sqrt{3}/2 & 1/2 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

**a.** For $(x, y) = (-2, 6)$,
$$\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} -1+3\sqrt{3} \\ \sqrt{3}+3 \end{bmatrix}.$$

**b.** Since the matrix is orthogonal, its inverse is its transpose:
$$\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1/2 & -\sqrt{3}/2 \\ \sqrt{3}/2 & 1/2 \end{bmatrix}\begin{bmatrix} 5 \\ 2 \end{bmatrix} = \begin{bmatrix} 5/2-\sqrt{3} \\ 5\sqrt{3}/2+1 \end{bmatrix}.$$
