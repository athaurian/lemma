---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 32
question_label: "7.5 Exercise 32"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A : \mathbb{C}^{2} \to \mathbb{C}^{2}$ be multiplication by the Hermitian matrix $A$ in Exercise 14, and find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ for which $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.

## Hint

Take $\mathbf{u}_1$ and $\mathbf{u}_2$ to be orthonormal eigenvectors of $A$ belonging to different eigenvalues.

## Solution

For $A = \begin{bmatrix} 3 & -i \\ i & 3 \end{bmatrix}$ the eigenvalues are $2$ and $4$, with orthonormal eigenvectors
$$\mathbf{u}_1 = \frac{1}{\sqrt2}\begin{bmatrix} i \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt2}\begin{bmatrix} -i \\ 1 \end{bmatrix}.$$
They are orthogonal unit vectors, and
$$T_A(\mathbf{u}_1) = 2\mathbf{u}_1, \qquad T_A(\mathbf{u}_2) = 4\mathbf{u}_2.$$
Since $\mathbf{u}_1 \cdot \mathbf{u}_2 = 0$, the images $T_A(\mathbf{u}_1) = 2\mathbf{u}_1$ and $T_A(\mathbf{u}_2) = 4\mathbf{u}_2$ are orthogonal as well.
