---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 146
question_label: "5.2 Exercise 40"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A$ is a diagonalizable matrix, then the rank of $A$ is the number of nonzero eigenvalues of $A$.

## Hint

Write $A = PDP^{-1}$ and note that rank is unchanged by multiplying by invertible matrices.

## Solution

If $A$ is diagonalizable, then $A = PDP^{-1}$ with $P$ invertible and

$$D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n),$$

where $\lambda_1, \ldots, \lambda_n$ are the eigenvalues of $A$ repeated according to their algebraic multiplicities.

Multiplying by an invertible matrix does not change rank, so

$$\operatorname{rank}(A) = \operatorname{rank}(D).$$

The rank of a diagonal matrix is the number of its nonzero diagonal entries. Hence

$$\operatorname{rank}(A) = \#\{i : \lambda_i \neq 0\},$$

which is exactly the number of nonzero eigenvalues of $A$, counted with multiplicity.
