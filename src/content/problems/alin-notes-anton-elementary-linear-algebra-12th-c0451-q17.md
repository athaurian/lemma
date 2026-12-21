---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 17
question_label: "7.5 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 5 & 0 & 0 \\ 0 & -1 & -1+i \\ 0 & -1-i & 0 \end{bmatrix}$$

## Hint

The first coordinate decouples: one eigenvalue is $5$ with eigenvector $\mathbf{e}_1$. The remaining eigenvalues come from the $2 \times 2$ lower-right block.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda-5)\left[(-\lambda-1)(-\lambda) - (-1+i)(-1-i)\right] = (\lambda-5)(\lambda^{2}+\lambda-2) = (\lambda-5)(\lambda-1)(\lambda+2).$$
So the eigenvalues are $5$, $1$, and $-2$.

For $\lambda = 5$: $\mathbf{v}_1 = (1, 0, 0)$.
For $\lambda = 1$: the block equations give $x_2 = -(1-i)x_3/2$, so $\mathbf{v}_2 = (0, 1, -1-i)$, with norm $\sqrt{3}$.
For $\lambda = -2$: $x_2 = (1-i)x_3$, so $\mathbf{v}_3 = (0, 1-i, 1)$, with norm $\sqrt{3}$.

Thus
$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{\sqrt{3}} & \frac{1-i}{\sqrt{3}} \\ 0 & \frac{-1-i}{\sqrt{3}} & \frac{1}{\sqrt{3}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 5 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{bmatrix}.$$
