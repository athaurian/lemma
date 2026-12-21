---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 114
question_label: "5.2 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q114.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$$

## Hint

The matrix is symmetric, so it has three real eigenvalues, and each eigenspace can be found from the null space of $A - \lambda I$.

## Solution

Expanding along the first row,

$$\det(A - \lambda I) = (1 - \lambda)\left((1 - \lambda)^2 - 1\right) = (1 - \lambda)(\lambda^2 - 2\lambda) = -\lambda(\lambda - 1)(\lambda - 2),$$

so the eigenvalues are $\lambda_1 = 0$, $\lambda_2 = 1$, $\lambda_3 = 2$, each with algebraic multiplicity $1$.

For $\lambda_1 = 0$:

$$A\mathbf{x} = \mathbf{0} \implies x_1 = 0, \quad x_2 + x_3 = 0 \implies \mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}.$$

For $\lambda_2 = 1$:

$$(A - I)\mathbf{x} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_2 = x_3 = 0 \implies \mathbf{x}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}.$$

For $\lambda_3 = 2$:

$$(A - 2I)\mathbf{x} = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & 1 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 = 0, \quad x_2 = x_3 \implies \mathbf{x}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}.$$

Therefore

$$P = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ -1 & 0 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$

Check with $P^{-1} = \begin{bmatrix} 0 & \tfrac{1}{2} & -\tfrac{1}{2} \\ 1 & 0 & 0 \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{bmatrix}$:

$$P^{-1}AP = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$
