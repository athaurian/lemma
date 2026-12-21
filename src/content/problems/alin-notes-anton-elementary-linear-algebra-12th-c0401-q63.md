---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 63
question_label: "7.1 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Repeat Exercise 13 with $\theta = 3\pi/4$.

## Hint

Use $\cos(3\pi/4) = -\sqrt{2}/2$ and $\sin(3\pi/4) = \sqrt{2}/2$ in the coordinate-change matrix $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$. The inverse is again the transpose.

## Solution

For $\theta = 3\pi/4$ the coordinate change is
$$\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} -\sqrt{2}/2 & \sqrt{2}/2 \\ -\sqrt{2}/2 & -\sqrt{2}/2 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

**a.** For $(x, y) = (-2, 6)$,
$$\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} \sqrt{2}+3\sqrt{2} \\ \sqrt{2}-3\sqrt{2} \end{bmatrix} = \begin{bmatrix} 4\sqrt{2} \\ -2\sqrt{2} \end{bmatrix}.$$

**b.** For $(x', y') = (5, 2)$,
$$\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -\sqrt{2}/2 & -\sqrt{2}/2 \\ \sqrt{2}/2 & -\sqrt{2}/2 \end{bmatrix}\begin{bmatrix} 5 \\ 2 \end{bmatrix} = \begin{bmatrix} -7\sqrt{2}/2 \\ 3\sqrt{2}/2 \end{bmatrix}.$$
