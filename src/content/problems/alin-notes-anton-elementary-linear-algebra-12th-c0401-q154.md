---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 154
question_label: "7.3 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
  - "true"
  - "true"
  - "true"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

a. If all eigenvalues of a symmetric matrix $A$ are positive, then $A$ is positive definite.

b. $x_1^2 - x_2^2 + x_3^2 + 4x_1x_2x_3$ is a quadratic form.

c. $(x_1 - 3x_2)^2$ is a quadratic form.

d. A positive definite matrix is invertible.

e. A symmetric matrix is either positive definite, negative definite, or indefinite.

f. If $A$ is positive definite, then $-A$ is negative definite.

g. $x \cdot x$ is a quadratic form for all $x$ in $\mathbb{R}^n$.

h. If $A$ is symmetric and invertible, and if $x^{T}Ax$ is a positive definite quadratic form, then $x^{T}A^{-1}x$ is also a positive definite quadratic form.

i. If $A$ is symmetric and has only positive eigenvalues, then $x^{T}Ax$ is a positive definite quadratic form.

j. If $A$ is a $2 \times 2$ symmetric matrix with positive entries and $\det(A) > 0$, then $A$ is positive definite.

k. If $A$ is symmetric, and if the quadratic form $x^{T}Ax$ has no cross product terms, then $A$ must be a diagonal matrix.

l. If $x^{T}Ax$ is a positive definite quadratic form in two variables and $c \neq 0$, then the graph of the equation $x^{T}Ax = c$ is an ellipse.

## Hint

For each statement, either apply the definitions of definiteness through the eigenvalues of a symmetric matrix or produce a counterexample. Pay special attention to the borderline cases of positive semidefinite matrices and to the sign of $c$.

## Solution

**a. True.** Since $A$ is symmetric, $A = Q\Lambda Q^{T}$. If every eigenvalue is positive, then for $x \neq \mathbf{0}$,
$$x^{T}Ax = \sum_i \lambda_i y_i^2 > 0, \qquad y = Q^{T}x \neq \mathbf{0},$$
so $A$ is positive definite.

**b. False.** The term $4x_1x_2x_3$ has degree $3$, so the expression is not a quadratic form.

**c. True.** $(x_1 - 3x_2)^2 = x_1^2 - 6x_1x_2 + 9x_2^2$ is a homogeneous polynomial of degree $2$, with symmetric matrix $\begin{bmatrix} 1 & -3 \\ -3 & 9 \end{bmatrix}$.

**d. True.** A positive definite matrix has positive eigenvalues, so $\det A$, the product of the eigenvalues, is positive and $A$ is invertible.

**e. False.** The matrix $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is symmetric and positive semidefinite, but it is none of positive definite, negative definite, or indefinite.

**f. True.** The eigenvalues of $-A$ are the negatives of the eigenvalues of $A$. If all are positive for $A$, all are negative for $-A$.

**g. True.** $x \cdot x = x^{T}Ix$, which is a quadratic form with $A = I$.

**h. True.** If $A$ is symmetric and positive definite, then $A^{-1}$ is symmetric and its eigenvalues $1/\lambda_i$ are positive.

**i. True.** This is the same argument as in (a), by orthogonal diagonalization of the symmetric matrix.

**j. True.** Write $A = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$ with $a, b, c > 0$. Then $\Delta_1 = a > 0$ and $\Delta_2 = \det A > 0$, so $A$ is positive definite by Theorem 7.3.4.

**k. True.** The coefficient of $x_ix_j$ for $i \neq j$ is $2a_{ij}$. Having no cross product terms forces $a_{ij} = 0$ for all $i \neq j$, so $A$ is diagonal.

**l. False.** If $c < 0$, the equation $x^{T}Ax = c$ has no real solution because $x^{T}Ax > 0$ for $x \neq \mathbf{0}$, so its graph is empty rather than an ellipse.
