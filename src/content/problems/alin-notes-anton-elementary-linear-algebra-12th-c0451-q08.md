---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 8
question_label: "7.5 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, verify that the eigenvalues of the Hermitian matrix $A$ are real and that eigenvectors from different eigenspaces are orthogonal (see Theorem 7.5.2).
$$A = \begin{bmatrix} 0 & 2i \\ -2i & 2 \end{bmatrix}$$

## Hint

Find the roots of $\lambda^{2} - 2\lambda - 4$, then compare the eigenspace vectors using the complex inner product.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -2i \\ 2i & \lambda - 2 \end{vmatrix} = \lambda(\lambda-2) - 4 = \lambda^{2} - 2\lambda - 4,$$
whose roots $\lambda = 1 \pm \sqrt{5}$ are real.

Eigenvectors are $\mathbf{v}_1 = (2i,\ 1+\sqrt{5})$ for $\lambda_1 = 1+\sqrt{5}$ and $\mathbf{v}_2 = (2i,\ 1-\sqrt{5})$ for $\lambda_2 = 1-\sqrt{5}$. Their inner product is
$$\mathbf{v}_1 \cdot \mathbf{v}_2 = \overline{2i}\,(2i) + (1+\sqrt{5})(1-\sqrt{5}) = (-2i)(2i) + (1-5) = 4 - 4 = 0,$$
so eigenvectors from different eigenspaces are orthogonal.
