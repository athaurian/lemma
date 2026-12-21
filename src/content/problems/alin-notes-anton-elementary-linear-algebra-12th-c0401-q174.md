---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 174
question_label: "7.4 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q174.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $\mathbf{x}$ is a unit eigenvector of a matrix $A$ corresponding to an eigenvalue $2$. What is the value of $\mathbf{x}^T A\mathbf{x}$?

## Hint

Use $A\mathbf{x} = 2\mathbf{x}$ and $\mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|^2 = 1$.

## Solution

Since $\mathbf{x}$ is a unit eigenvector with eigenvalue $2$, $A\mathbf{x} = 2\mathbf{x}$ and $\mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|^2 = 1$. Therefore
$$\mathbf{x}^T A\mathbf{x} = \mathbf{x}^T(2\mathbf{x}) = 2\mathbf{x}^T\mathbf{x} = 2.$$
