---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 111
question_label: "5.2 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q111.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

$$A = \begin{bmatrix} 1 & 0 \\ 6 & -1 \end{bmatrix}$$

## Hint

Find the eigenvalues from $\det(A - \lambda I) = 0$, find an eigenvector for each eigenvalue, and use the eigenvectors as the columns of $P$.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} 1 - \lambda & 0 \\ 6 & -1 - \lambda \end{vmatrix} = (1 - \lambda)(-1 - \lambda) = \lambda^2 - 1,$$

so the eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = -1$.

For $\lambda_1 = 1$:

$$(A - I)\mathbf{x} = \begin{bmatrix} 0 & 0 \\ 6 & -2 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 3x_1 - x_2 = 0 \implies \mathbf{x}_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}.$$

For $\lambda_2 = -1$:

$$(A + I)\mathbf{x} = \begin{bmatrix} 2 & 0 \\ 6 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 = 0 \implies \mathbf{x}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

Therefore

$$P = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Check with $P^{-1} = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}$:

$$P^{-1}AP = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 6 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$
