---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 120
question_label: "5.2 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

$$A = \begin{bmatrix} 5 & 0 & 0 \\ 1 & 5 & 0 \\ 0 & 1 & 5 \end{bmatrix}$$

## Hint

The only eigenvalue is the diagonal entry $5$, so compare its algebraic multiplicity $3$ with the nullity of $A - 5I$.

## Solution

The matrix is lower triangular, which means the characteristic polynomial is

$$\det(A - \lambda I) = (5 - \lambda)^3.$$

Thus $\lambda = 5$ is the only eigenvalue, with algebraic multiplicity $3$.

Next

$$A - 5I = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

has rank $2$, so the geometric multiplicity of $\lambda = 5$ is $3 - 2 = 1$.

Since $1 < 3$, the geometric multiplicity is smaller than the algebraic multiplicity, and $A$ is not diagonalizable.
