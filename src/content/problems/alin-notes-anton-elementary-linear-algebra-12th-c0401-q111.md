---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 111
question_label: "7.2 Exercise 30"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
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

Is the converse of Theorem 7.2.2 (b) true? Justify your answer.

## Hint

The converse would say that a matrix whose eigenvectors from different eigenspaces are orthogonal must be symmetric. Look for a non-symmetric matrix with two orthogonal eigenspaces.

## Solution

No. Theorem 7.2.2(b) says that a symmetric matrix has orthogonal eigenvectors from different eigenspaces. The converse would claim that if eigenvectors from different eigenspaces are orthogonal, then the matrix is symmetric. The following counterexample shows this is false:
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$
Here $A$ is not symmetric since the $(1,2)$ entry is $1$ while the $(2,1)$ entry is $0$. The eigenspace for $\lambda = 1$ is $\operatorname{span}\{(1,0,0)^T\}$ and the eigenspace for $\lambda = 2$ is $\operatorname{span}\{(0,0,1)^T\}$. These two eigenspaces are orthogonal, so the hypothesis holds.

The matrix $A$ is not diagonalizable, which is what allows the counterexample: as Exercise 21 shows, if $A$ is diagonalizable and its eigenvectors from distinct eigenspaces are orthogonal, then $A$ is symmetric.
