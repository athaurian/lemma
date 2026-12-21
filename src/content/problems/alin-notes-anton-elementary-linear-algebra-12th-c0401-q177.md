---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 177
question_label: "7.4 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. Suppose that $A$ is an $n \times n$ symmetric matrix and
$$q(\mathbf{x}) = \mathbf{x}^T A\mathbf{x}$$
where $\mathbf{x}$ is a vector in $\mathbb{R}^n$ that is expressed in column form. What can you say about the value of $q$ if $\mathbf{x}$ is a unit eigenvector corresponding to an eigenvalue $\lambda$ of $A$?

## Hint

Use $A\mathbf{x} = \lambda\mathbf{x}$ and $\mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|^2 = 1$.

## Solution

If $\mathbf{x}$ is a unit eigenvector with eigenvalue $\lambda$, then $A\mathbf{x} = \lambda\mathbf{x}$ and $\|\mathbf{x}\| = 1$. Hence
$$q(\mathbf{x}) = \mathbf{x}^T A\mathbf{x} = \mathbf{x}^T(\lambda\mathbf{x}) = \lambda\,\mathbf{x}^T\mathbf{x} = \lambda\|\mathbf{x}\|^2 = \lambda.$$
So $q$ takes exactly the eigenvalue $\lambda$ at every unit eigenvector for $\lambda$. For a nonunit eigenvector $\mathbf{v}$ the same computation gives $q(\mathbf{v}) = \lambda\|\mathbf{v}\|^2$.
