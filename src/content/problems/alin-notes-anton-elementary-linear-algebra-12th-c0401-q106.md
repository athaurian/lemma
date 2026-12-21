---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 106
question_label: "7.2 Exercise 25"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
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

Prove that if $A$ is any $m \times n$ matrix, then $A^TA$ has an orthonormal set of $n$ eigenvectors.

## Hint

Show that $A^TA$ is symmetric and then apply the theorem that every real symmetric matrix is orthogonally diagonalizable.

## Solution

First, $A^TA$ is $n \times n$ and symmetric:
$$(A^TA)^T = A^T(A^T)^T = A^TA.$$
By the spectral theorem for symmetric matrices (Theorem 7.2.1), a real symmetric matrix is orthogonally diagonalizable. Hence there is an orthogonal matrix $P = [\mathbf{u}_1 \, \cdots \, \mathbf{u}_n]$ and a diagonal matrix $D$ with
$$A^TA = PDP^T.$$
Equivalently, the columns of $P$ are eigenvectors of $A^TA$, and they are orthonormal because $P$ is orthogonal. Thus $A^TA$ has an orthonormal set of $n$ eigenvectors.

As a further observation, its eigenvalues are nonnegative: if $A^TA\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then
$$\lambda\|\mathbf{x}\|^2 = \mathbf{x}^T A^TA\mathbf{x} = \|A\mathbf{x}\|^2 \ge 0.$$
