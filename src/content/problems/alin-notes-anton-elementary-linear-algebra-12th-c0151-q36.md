---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

36. Prove that a square matrix $A$ is invertible if and only if $A^{T}A$ is invertible.

## Hint

Use $\det(A^{T}) = \det(A)$ for one direction, and the null space of $A$ for the other.

## Solution

First suppose $A$ is invertible. Then $\det(A) \neq 0$ and $\det(A^{T}) = \det(A) \neq 0$, so $A^{T}$ is invertible. A product of invertible matrices is invertible, so $A^{T}A$ is invertible.

Conversely, suppose $A^{T}A$ is invertible and let $A\mathbf{x} = \mathbf{0}$. Multiplying on the left by $A^{T}$ gives $A^{T}A\mathbf{x} = \mathbf{0}$, and since $A^{T}A$ is invertible this forces $\mathbf{x} = \mathbf{0}$. Thus the only solution of $A\mathbf{x} = \mathbf{0}$ is the trivial one, which for a square matrix $A$ means $A$ is invertible.
