---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 117
question_label: "5.2 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

$$A = \begin{bmatrix} -1 & 4 & -2 \\ -3 & 4 & 0 \\ -3 & 1 & 3 \end{bmatrix}$$

## Hint

Compute the characteristic polynomial, then find the dimension of each eigenspace as $3 - \operatorname{rank}(\lambda I - A)$.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -1 - \lambda & 4 & -2 \\ -3 & 4 - \lambda & 0 \\ -3 & 1 & 3 - \lambda \end{vmatrix} = -(\lambda - 1)(\lambda - 2)(\lambda - 3),$$

so the eigenvalues are $\lambda = 1, 2, 3$, each with algebraic multiplicity $1$.

Every eigenvalue has at least one eigenvector, and an eigenspace cannot have dimension larger than the algebraic multiplicity, so the geometric multiplicity of each eigenvalue is also $1$. Since geometric and algebraic multiplicities agree, $A$ is diagonalizable.

Eigenvectors:

- For $\lambda = 1$: $(A - I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_1 = (1,1,1)$.
- For $\lambda = 2$: $(A - 2I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_2 = (2,3,3)$.
- For $\lambda = 3$: $(A - 3I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_3 = (1,3,4)$.

Therefore

$$P = \begin{bmatrix} 1 & 2 & 1 \\ 1 & 3 & 3 \\ 1 & 3 & 4 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}.$$
