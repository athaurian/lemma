---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 180
question_label: "7.4 Technology Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q180.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the maximum and minimum values of the following quadratic form subject to the stated constraint, and specify the points at which those values are attained.

$$w = 2x^2 + y^2 + z^2 + 2xy + 2xz, \qquad x^2 + y^2 + z^2 = 1$$

## Hint

Write the form as $\mathbf{x}^T A\mathbf{x}$ with $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$ and compute its eigenvalues and unit eigenvectors.

## Solution

The symmetric matrix is
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix},$$
with characteristic polynomial
$$\det(\lambda I - A) = \lambda(\lambda - 1)(\lambda - 3).$$
The eigenvalues are $0$, $1$, and $3$, so on the unit sphere the maximum is $3$ and the minimum is $0$.

For $\lambda = 3$, solving $(A - 3I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = \pm\frac{1}{\sqrt{6}}(2, 1, 1)$, so the maximum $3$ is attained at $(x, y, z) = \pm\frac{1}{\sqrt{6}}(2, 1, 1)$.

For $\lambda = 0$, solving $A\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = \pm\frac{1}{\sqrt{3}}(1, -1, -1)$, so the minimum $0$ is attained at $(x, y, z) = \pm\frac{1}{\sqrt{3}}(1, -1, -1)$.
