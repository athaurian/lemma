---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 17
question_label: "9.4 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the singular values of $A^T A$ are the squares of the singular values of $A$.

## Hint

The singular values of a symmetric matrix $M$ are the square roots of the eigenvalues of $M^T M = M^2$, and the eigenvalues of $M^2$ are the squares of the eigenvalues of $M$.

## Solution

Let $A$ be $m \times n$. The matrix $M = A^T A$ is symmetric and positive semidefinite, so its eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$ are nonnegative, and by definition the singular values of $A$ are $\sigma_i = \sqrt{\lambda_i}$ for $i = 1, \ldots, n$ (with zeros included).

The singular values of $M$ are the square roots of the eigenvalues of $M^T M$. Since $M$ is symmetric,
$$
M^T M = M^2.
$$
Because $M$ is orthogonally diagonalizable, $M = QD Q^T$ with $Q$ orthogonal and $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$, so
$$
M^2 = QD^2Q^T,
$$
which means the eigenvalues of $M^2$ are $\lambda_1^2, \lambda_2^2, \ldots, \lambda_n^2$. Therefore the singular values of $M = A^T A$ are
$$
\sqrt{\lambda_i^2} = \lambda_i = \sigma_i^2 \qquad (i = 1, \ldots, n),
$$
that is, the squares of the singular values of $A$.
