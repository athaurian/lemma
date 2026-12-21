---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 151
question_label: "7.3 Exercise 35"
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

35. What property must a symmetric $2 \times 2$ matrix $A$ have for $x^{T}Ax = 1$ to represent a circle?

## Hint

In an orthonormal eigenbasis the equation becomes $\lambda_1u^2 + \lambda_2v^2 = 1$. A circle requires equal coefficients.

## Solution

The matrix $A$ must be a positive scalar multiple of the identity: $A = \lambda I$ with $\lambda > 0$.

By the orthogonal diagonalization theorem, $A = Q\Lambda Q^{T}$ with $Q$ orthogonal and $\Lambda = \operatorname{diag}(\lambda_1, \lambda_2)$. Setting $x = Qu$, the equation becomes
$$\lambda_1u^2 + \lambda_2v^2 = 1.$$
This represents a circle exactly when $\lambda_1 = \lambda_2 > 0$, in which case $\lambda(u^2 + v^2) = 1$ is the circle of radius $1/\sqrt{\lambda}$. Since $\Lambda = \lambda I$, then $A = Q(\lambda I)Q^{T} = \lambda I$. Conversely, if $A = \lambda I$ with $\lambda > 0$, the equation is $\lambda(x^2 + y^2) = 1$, a circle.
