---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 59
question_label: "Supplementary Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q59.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a unitary matrix $U$ that diagonalizes
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$$
and determine the diagonal matrix $D = U^{-1}AU$.

## Hint

Write $A = I + C$ where $C$ is the cyclic permutation matrix, and use the cube roots of unity $1, \omega, \omega^{2}$ with $\omega = e^{2\pi i/3}$.

## Solution

Let $C = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}$, so that $A = I + C$. The eigenvectors of $C$ are $(1,1,1)$, $(1,\omega,\omega^{2})$, and $(1,\omega^{2},\omega)$ with eigenvalues $1$, $\omega$, and $\omega^{2}$, where $\omega = -\frac12 + \frac{\sqrt3}{2}i$. Hence the eigenvalues of $A$ are $2$, $1+\omega$, and $1+\omega^{2}$.

Since $C$ is a permutation matrix its eigenvectors are orthonormal after normalization, so
$$U = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 & 1 & 1 \\ 1 & \omega & \omega^{2} \\ 1 & \omega^{2} & \omega \end{bmatrix}$$
is unitary and
$$D = U^{-1}AU = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1+\omega & 0 \\ 0 & 0 & 1+\omega^{2} \end{bmatrix} = \begin{bmatrix} 2 & 0 & 0 \\ 0 & \frac32 + \frac{\sqrt3}{2}i & 0 \\ 0 & 0 & \frac32 - \frac{\sqrt3}{2}i \end{bmatrix}.$$
