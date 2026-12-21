---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 24
question_label: "7.5 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, verify that the eigenvalues of the skew-Hermitian matrix $A$ are pure imaginary numbers.
$$A = \begin{bmatrix} 0 & 3i \\ 3i & 0 \end{bmatrix}$$

## Hint

Check that $A^{*} = -A$, then compute $\det(\lambda I - A)$.

## Solution

Here $\overline{a_{12}} = \overline{3i} = -3i = -a_{21}$ and the diagonal is zero, so $A^{*} = -A$.

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -3i \\ -3i & \lambda \end{vmatrix} = \lambda^{2} - (3i)^{2} = \lambda^{2} + 9,$$
with roots $\lambda = \pm 3i$. Both eigenvalues are pure imaginary numbers.
