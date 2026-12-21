---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 113
question_label: "5.2 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q113.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

$$A = \begin{bmatrix} 2 & 0 & -2 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}$$

## Hint

This matrix is block triangular with a repeated eigenvalue, so the eigenspace for the repeated eigenvalue may have dimension greater than one.

## Solution

Because $A$ is block triangular with blocks $(2)$ and $\begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$, its characteristic polynomial is

$$\det(A - \lambda I) = (2 - \lambda)(3 - \lambda)^2,$$

so the eigenvalues are $\lambda_1 = 2$ and $\lambda_2 = 3$ (algebraic multiplicity $2$).

For $\lambda_1 = 2$:

$$(A - 2I)\mathbf{x} = \begin{bmatrix} 0 & 0 & -2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_2 = x_3 = 0 \implies \mathbf{x}_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}.$$

For $\lambda_2 = 3$:

$$(A - 3I)\mathbf{x} = \begin{bmatrix} -1 & 0 & -2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 + 2x_3 = 0,$$

which gives two independent eigenvectors, for example

$$\mathbf{x}_2 = \begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{x}_3 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}.$$

The geometric multiplicity of $\lambda = 3$ is $2$, equal to its algebraic multiplicity. Therefore

$$P = \begin{bmatrix} 1 & -2 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}.$$

Check with $P^{-1} = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$: multiplying out gives exactly the diagonal matrix above.
