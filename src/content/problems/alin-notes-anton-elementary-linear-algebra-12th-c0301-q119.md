---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 119
question_label: "5.2 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 3 & 0 & 1 \end{bmatrix}$$

## Hint

The matrix is lower triangular, so the eigenvalues are the diagonal entries. For the repeated eigenvalue, count the rank of $A - \lambda I$.

## Solution

The matrix is lower triangular, which means its eigenvalues are the diagonal entries:

$$\lambda = 0 \quad (\text{algebraic multiplicity } 2), \qquad \lambda = 1 \quad (\text{algebraic multiplicity } 1).$$

For $\lambda = 0$:

$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 3 & 0 & 1 \end{bmatrix},$$

which has rank $1$, so the geometric multiplicity of $\lambda = 0$ is $3 - 1 = 2$, equal to its algebraic multiplicity.

For $\lambda = 1$:

$$A - I = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 3 & 0 & 0 \end{bmatrix},$$

which has rank $2$, so the geometric multiplicity of $\lambda = 1$ is $3 - 2 = 1$, equal to its algebraic multiplicity.

All multiplicities agree, so $A$ is diagonalizable. Choosing eigenvectors

$$\mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad \mathbf{x}_2 = \begin{bmatrix} -1 \\ 0 \\ 3 \end{bmatrix} \quad (\lambda = 0), \qquad \mathbf{x}_3 = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \quad (\lambda = 1),$$

gives

$$P = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 3 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
