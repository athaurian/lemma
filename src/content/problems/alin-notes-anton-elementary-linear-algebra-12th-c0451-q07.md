---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 7
question_label: "7.5 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, verify that the eigenvalues of the Hermitian matrix $A$ are real and that eigenvectors from different eigenspaces are orthogonal (see Theorem 7.5.2).
$$A = \begin{bmatrix} 3 & 2-3i \\ 2+3i & -1 \end{bmatrix}$$

## Hint

Solve the characteristic equation $\det(\lambda I - A) = 0$, then check orthogonality with the complex inner product $\mathbf{u} \cdot \mathbf{v} = \overline{u_1}v_1 + \overline{u_2}v_2$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 3 & -2+3i \\ -2-3i & \lambda + 1 \end{vmatrix} = (\lambda-3)(\lambda+1) - 13 = \lambda^{2} - 2\lambda - 16.$$
Its roots are $\lambda = 1 \pm \sqrt{17}$, which are real.

For $\lambda_1 = 1+\sqrt{17}$ an eigenvector is $\mathbf{v}_1 = (2-3i,\ \sqrt{17}-2)$, since $(2-\sqrt{17})(2-3i) + (2-3i)(\sqrt{17}-2) = 0$. For $\lambda_2 = 1-\sqrt{17}$ an eigenvector is $\mathbf{v}_2 = (2-3i,\ -(\sqrt{17}+2))$. Then
$$\mathbf{v}_1 \cdot \mathbf{v}_2 = (2+3i)(2-3i) + (\sqrt{17}-2)(-(\sqrt{17}+2)) = 13 - 13 = 0,$$
so the eigenvectors from different eigenspaces are orthogonal.
