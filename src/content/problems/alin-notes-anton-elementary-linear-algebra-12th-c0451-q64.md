---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 64
question_label: "Supplementary Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove:

a. If $Q$ is an $m \times n$ matrix, then $C = QQ^{T}$ is symmetric and positive semidefinite.

b. The eigenvalues of $C$ are nonnegative. [Suggestion: Look at the proof of Theorem 7.3.2 (a).]

## Hint

For (a) compute $\mathbf{x}^{T}C\mathbf{x}$ as a norm. For (b) test the Rayleigh quotient on an eigenvector.

## Solution

**a.** Symmetry:
$$C^{T} = (QQ^{T})^{T} = (Q^{T})^{T}Q^{T} = QQ^{T} = C.$$
For any $\mathbf{x}$,
$$\mathbf{x}^{T}C\mathbf{x} = \mathbf{x}^{T}QQ^{T}\mathbf{x} = (Q^{T}\mathbf{x})^{T}(Q^{T}\mathbf{x}) = \|Q^{T}\mathbf{x}\|^{2} \ge 0,$$
so $C$ is positive semidefinite.

**b.** If $C\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then
$$\lambda\|\mathbf{x}\|^{2} = \mathbf{x}^{T}(\lambda\mathbf{x}) = \mathbf{x}^{T}C\mathbf{x} = \|Q^{T}\mathbf{x}\|^{2} \ge 0,$$
so $\lambda \ge 0$.
