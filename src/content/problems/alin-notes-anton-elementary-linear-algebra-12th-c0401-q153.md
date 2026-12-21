---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 153
question_label: "7.3 Exercise 37"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. Prove: If $A$ is an $n \times n$ symmetric matrix all of whose eigenvalues are nonnegative, then $x^{T}Ax \ge 0$ for all nonzero $x$ in the vector space $\mathbb{R}^n$.

## Hint

Use the orthogonal diagonalization $A = Q\Lambda Q^{T}$ and write $x^{T}Ax$ as a sum of eigenvalue-weighted squares.

## Solution

Since $A$ is symmetric, there is an orthogonal matrix $Q$ and a diagonal matrix $\Lambda = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$ with $A = Q\Lambda Q^{T}$, where the $\lambda_i$ are the eigenvalues of $A$.

Let $x \in \mathbb{R}^n$ and set $y = Q^{T}x = (y_1, \ldots, y_n)^{T}$. Because $Q^{T} = Q^{-1}$,
$$x^{T}Ax = x^{T}Q\Lambda Q^{T}x = y^{T}\Lambda y = \sum_{i=1}^{n}\lambda_iy_i^2.$$
Each $\lambda_i \ge 0$ by hypothesis and each $y_i^2 \ge 0$, so every term is nonnegative and hence
$$x^{T}Ax = \sum_{i=1}^{n}\lambda_iy_i^2 \ge 0.$$
This holds for every $x$, including every nonzero $x$.
