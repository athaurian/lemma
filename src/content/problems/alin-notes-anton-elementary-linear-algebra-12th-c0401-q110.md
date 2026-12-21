---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 110
question_label: "7.2 Exercise 29"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A$ is a symmetric orthogonal matrix, then $1$ and $-1$ are the only possible eigenvalues.

## Hint

An orthogonal matrix satisfies $A^TA = I$, and symmetry turns this into $A^2 = I$. Apply $A^2$ to an eigenvector.

## Solution

Because $A$ is orthogonal, $A^TA = I$. Because $A$ is symmetric, $A^T = A$, hence
$$A^2 = A^TA = I.$$
Let $\lambda$ be an eigenvalue of $A$ with eigenvector $\mathbf{x} \neq \mathbf{0}$. Then
$$\mathbf{x} = I\mathbf{x} = A^2\mathbf{x} = A(A\mathbf{x}) = A(\lambda\mathbf{x}) = \lambda^2\mathbf{x}.$$
So $(\lambda^2 - 1)\mathbf{x} = \mathbf{0}$. Since $\mathbf{x} \neq \mathbf{0}$, $\lambda^2 = 1$, hence $\lambda = 1$ or $\lambda = -1$.
