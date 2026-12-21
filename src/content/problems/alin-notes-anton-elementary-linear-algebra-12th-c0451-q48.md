---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 48
question_label: "7.5 Exercise 48"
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

Working with Proofs. Prove that the eigenvalues of a Hermitian matrix are real.

## Hint

For $A\mathbf{v} = \lambda\mathbf{v}$, compare $A\mathbf{v}\cdot\mathbf{v}$ with $\mathbf{v}\cdot A\mathbf{v}$ and use $A^{*} = A$.

## Solution

Let $A$ be Hermitian and $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Then
$$\lambda\|\mathbf{v}\|^{2} = (A\mathbf{v})\cdot\mathbf{v} = \mathbf{v}\cdot A^{*}\mathbf{v} = \mathbf{v}\cdot(A\mathbf{v}) = \overline{\lambda}\|\mathbf{v}\|^{2},$$
where the second equality is Exercise 28. Since $\|\mathbf{v}\|^{2} \neq 0$, $\lambda = \overline{\lambda}$, so $\lambda$ is real.
