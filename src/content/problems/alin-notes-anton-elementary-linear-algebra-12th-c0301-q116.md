---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 116
question_label: "5.2 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q116.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Follow the directions in Exercise 9 for the matrix

$$A = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 1 & 2 \end{bmatrix}$$

The directions in Exercise 9 are:

a. Find the eigenvalues of $A$.
b. For each eigenvalue $\lambda$, find the rank of the matrix $\lambda I - A$.
c. Is $A$ diagonalizable? Justify your conclusion.

## Hint

The repeated eigenvalue is the one to test: compare its algebraic multiplicity with the nullity of $\lambda I - A$.

## Solution

(a) Because $A$ is lower triangular, its eigenvalues are the diagonal entries:

$$\lambda = 3 \quad (\text{algebraic multiplicity } 1), \qquad \lambda = 2 \quad (\text{algebraic multiplicity } 2).$$

Equivalently, $\det(A - \lambda I) = (3 - \lambda)(2 - \lambda)^2$.

(b) For $\lambda = 2$:

$$2I - A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & -1 & 0 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

so $\operatorname{rank}(2I - A) = 2$.

For $\lambda = 3$:

$$3I - A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -1 & 1 \end{bmatrix} \to \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix},$$

so $\operatorname{rank}(3I - A) = 2$.

(c) The geometric multiplicity of $\lambda = 2$ is $3 - 2 = 1$, which is smaller than its algebraic multiplicity $2$. Therefore $A$ is not diagonalizable.
