---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 40
question_label: "7.5 Exercise 40"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that the eigenvalues of a skew-Hermitian matrix are either zero or pure imaginary.

## Hint

For an eigenpair $A\mathbf{v} = \lambda\mathbf{v}$, compare $\lambda\|\mathbf{v}\|^{2} = A\mathbf{v}\cdot\mathbf{v}$ with $\mathbf{v}\cdot A\mathbf{v}$ using $A^{*} = -A$ and Exercise 28.

## Solution

Let $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Then
$$\lambda\|\mathbf{v}\|^{2} = (A\mathbf{v})\cdot\mathbf{v} = \mathbf{v}\cdot A^{*}\mathbf{v} = \mathbf{v}\cdot(-A\mathbf{v}) = -\mathbf{v}\cdot(A\mathbf{v}) = -\overline{\lambda}\|\mathbf{v}\|^{2},$$
using Exercise 28 for the second equality. Since $\|\mathbf{v}\|^{2} \neq 0$, we get $\lambda = -\overline{\lambda}$. Writing $\lambda = x+iy$ gives $x+iy = -x+iy$, so $x = 0$. Hence $\lambda = iy$ is zero or pure imaginary.
