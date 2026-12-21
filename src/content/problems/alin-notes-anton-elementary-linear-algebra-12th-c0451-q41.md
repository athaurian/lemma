---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 41
question_label: "7.5 Exercise 41"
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

Working with Proofs. Prove that the eigenvalues of a unitary matrix have modulus $1$.

## Hint

A unitary matrix preserves norms, so compare $\|A\mathbf{v}\|$ with $\|\mathbf{v}\|$ for an eigenvector.

## Solution

Let $A$ be unitary and $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Since $A$ is unitary it preserves lengths,
$$\|\mathbf{v}\| = \|A\mathbf{v}\| = \|\lambda\mathbf{v}\| = |\lambda|\,\|\mathbf{v}\|.$$
Dividing by $\|\mathbf{v}\| \neq 0$ gives $|\lambda| = 1$.
