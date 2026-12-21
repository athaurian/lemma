---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 18
question_label: "9.4 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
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

Prove that if $A = U\Sigma V^T$ is a singular value decomposition of $A$, then $U$ orthogonally diagonalizes $AA^T$.

## Hint

Substitute the SVD into $AA^T$ and use $V^T V = I$ and $U^T U = I$. Recall that $\Sigma\Sigma^T$ is diagonal.

## Solution

Using $A = U\Sigma V^T$ and the orthogonality of $V$,
$$
AA^T = (U\Sigma V^T)(U\Sigma V^T)^T = U\Sigma V^T V \Sigma^T U^T = U(\Sigma\Sigma^T)U^T.
$$
The matrix $\Sigma$ is $m \times n$ with only its first $k$ diagonal entries nonzero, so $\Sigma\Sigma^T$ is the $m \times m$ diagonal matrix
$$
\Sigma\Sigma^T = \operatorname{diag}(\sigma_1^2, \sigma_2^2, \ldots, \sigma_k^2, 0, \ldots, 0).
$$
Since $U$ is orthogonal, $U^T = U^{-1}$, and the equation $AA^T = U(\Sigma\Sigma^T)U^{-1}$ exhibits $U$ as a matrix that diagonalizes $AA^T$. Because $U$ is orthogonal, it orthogonally diagonalizes $AA^T$. The diagonal entries of $\Sigma\Sigma^T$ are the eigenvalues of $AA^T$, and the columns of $U$ are corresponding orthonormal eigenvectors.
