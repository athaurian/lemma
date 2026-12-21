---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 124
question_label: "5.2 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, use the method of Example 6 to compute the matrix $A^{10}$.

$$A = \begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}$$

## Hint

The matrix is triangular, so the eigenvalues are $1$ and $2$. Diagonalize and use $A^{10} = PD^{10}P^{-1}$.

## Solution

Because $A$ is upper triangular, its eigenvalues are the diagonal entries $1$ and $2$, and

$$\det(A - \lambda I) = (1 - \lambda)(2 - \lambda).$$

For $\lambda_1 = 1$:

$$(A - I)\mathbf{x} = \begin{bmatrix} 0 & 0 \\ -1 & 1 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 = x_2 \implies \mathbf{x}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}.$$

For $\lambda_2 = 2$:

$$(A - 2I)\mathbf{x} = \begin{bmatrix} -1 & 0 \\ -1 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 = 0 \implies \mathbf{x}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

With

$$P = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix},$$

we get $A = PDP^{-1}$ and therefore

$$A^{10} = PD^{10}P^{-1} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1024 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -1023 & 1024 \end{bmatrix}.$$

As a check, $A^k = \begin{bmatrix} 1 & 0 \\ 1 - 2^k & 2^k \end{bmatrix}$ for every positive integer $k$, which gives the same result for $k = 10$.
