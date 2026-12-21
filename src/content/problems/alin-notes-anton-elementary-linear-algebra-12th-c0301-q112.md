---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 112
question_label: "5.2 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q112.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

$$A = \begin{bmatrix} -14 & 12 \\ -20 & 17 \end{bmatrix}$$

## Hint

Find the eigenvalues from $\det(A - \lambda I) = 0$, find an eigenvector for each eigenvalue, and use the eigenvectors as the columns of $P$.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -14 - \lambda & 12 \\ -20 & 17 - \lambda \end{vmatrix} = (-14 - \lambda)(17 - \lambda) + 240 = \lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2),$$

so the eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = 2$.

For $\lambda_1 = 1$:

$$(A - I)\mathbf{x} = \begin{bmatrix} -15 & 12 \\ -20 & 16 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 5x_1 - 4x_2 = 0 \implies \mathbf{x}_1 = \begin{bmatrix} 4 \\ 5 \end{bmatrix}.$$

For $\lambda_2 = 2$:

$$(A - 2I)\mathbf{x} = \begin{bmatrix} -16 & 12 \\ -20 & 15 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 4x_1 - 3x_2 = 0 \implies \mathbf{x}_2 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}.$$

Therefore

$$P = \begin{bmatrix} 4 & 3 \\ 5 & 4 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}.$$

Check with $P^{-1} = \begin{bmatrix} 4 & -3 \\ -5 & 4 \end{bmatrix}$ (since $\det(P) = 1$):

$$P^{-1}AP = \begin{bmatrix} 4 & -3 \\ -5 & 4 \end{bmatrix}\begin{bmatrix} -14 & 12 \\ -20 & 17 \end{bmatrix}\begin{bmatrix} 4 & 3 \\ 5 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}.$$
