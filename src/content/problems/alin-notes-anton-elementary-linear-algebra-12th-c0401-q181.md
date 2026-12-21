---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 181
question_label: "7.4 Technology Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q181.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the temperature at a point $(x, y)$ on a metal plate is $T(x, y) = 4x^2 - 4xy + y^2$. An ant walking on the plate traverses a circle of radius 5 centered at the origin. What are the highest and lowest temperatures encountered by the ant?

## Hint

The temperature is a quadratic form with matrix $\begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}$. On a circle of radius 5 its extreme values are $25$ times the eigenvalues.

## Solution

The quadratic form is $T = \mathbf{x}^T A\mathbf{x}$ with
$$A = \begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}.$$
The trace is $5$ and the determinant is $4 \cdot 1 - (-2)(-2) = 0$, so the eigenvalues are $5$ and $0$. On the circle $\|\mathbf{x}\| = 5$,
$$0 = 25 \cdot 0 \le T \le 25 \cdot 5 = 125.$$

The maximum $125$ is attained at the unit eigenvectors of $5$. Solving $(A - 5I)\mathbf{x} = \mathbf{0}$ gives $x = -2y$, so the points are $(x, y) = \pm(2\sqrt{5}, -\sqrt{5})$.

The minimum $0$ is attained at the unit eigenvectors of $0$. Solving $A\mathbf{x} = \mathbf{0}$ gives $y = 2x$, so the points are $(x, y) = \pm(\sqrt{5}, 2\sqrt{5})$.

The highest temperature is $125$ and the lowest is $0$.
