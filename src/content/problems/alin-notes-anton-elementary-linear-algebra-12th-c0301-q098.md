---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q098"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 98
question_label: "5.1 Exercise 33"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $\lambda$ is an eigenvalue of an invertible matrix $A$ and $\mathbf{x}$ is a corresponding eigenvector, then $1/\lambda$ is an eigenvalue of $A^{-1}$ and $\mathbf{x}$ is a corresponding eigenvector.

## Hint

Start from $A\mathbf{x} = \lambda\mathbf{x}$ and apply $A^{-1}$ to both sides. Explain why $\lambda \neq 0$.

## Solution

Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$.

First, $\lambda \neq 0$: if $\lambda = 0$, then $A\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \neq \mathbf{0}$, so $A$ would be singular, contradicting that $A$ is invertible.

Applying $A^{-1}$ to both sides of $A\mathbf{x} = \lambda\mathbf{x}$ gives

$$\mathbf{x} = A^{-1}(\lambda\mathbf{x}) = \lambda A^{-1}\mathbf{x}.$$

Dividing by $\lambda \neq 0$,

$$A^{-1}\mathbf{x} = \frac{1}{\lambda}\mathbf{x}.$$

Since $\mathbf{x} \neq \mathbf{0}$, the vector $\mathbf{x}$ is an eigenvector of $A^{-1}$ with corresponding eigenvalue $1/\lambda$.
