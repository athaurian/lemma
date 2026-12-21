---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 115
question_label: "5.2 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q115.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$A = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{bmatrix}$$

a. Find the eigenvalues of $A$.
b. For each eigenvalue $\lambda$, find the rank of the matrix $\lambda I - A$.
c. Is $A$ diagonalizable? Justify your conclusion.

## Hint

The rank of $\lambda I - A$ determines the geometric multiplicity $3 - \operatorname{rank}(\lambda I - A)$, which you compare with the algebraic multiplicity.

## Solution

(a) Expand $\det(A - \lambda I)$ along the second row:

$$\det(A - \lambda I) = \begin{vmatrix} 4 - \lambda & 0 & 1 \\ 2 & 3 - \lambda & 2 \\ 1 & 0 & 4 - \lambda \end{vmatrix} = (3 - \lambda)\left((4 - \lambda)^2 - 1\right) = (3 - \lambda)(\lambda - 3)(\lambda - 5).$$

So the characteristic polynomial is $-(\lambda - 3)^2(\lambda - 5)$ and the eigenvalues are

$$\lambda = 3 \quad (\text{algebraic multiplicity } 2), \qquad \lambda = 5 \quad (\text{algebraic multiplicity } 1).$$

(b) For $\lambda = 3$:

$$3I - A = \begin{bmatrix} -1 & 0 & -1 \\ -2 & 0 & -2 \\ -1 & 0 & -1 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

so $\operatorname{rank}(3I - A) = 1$.

For $\lambda = 5$:

$$5I - A = \begin{bmatrix} 1 & 0 & -1 \\ -2 & 2 & -2 \\ -1 & 0 & 1 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & -1 \\ 0 & 2 & -4 \\ 0 & 0 & 0 \end{bmatrix},$$

so $\operatorname{rank}(5I - A) = 2$.

(c) The geometric multiplicities are $3 - 1 = 2$ for $\lambda = 3$ and $3 - 2 = 1$ for $\lambda = 5$. They equal the corresponding algebraic multiplicities, so $A$ is diagonalizable.
