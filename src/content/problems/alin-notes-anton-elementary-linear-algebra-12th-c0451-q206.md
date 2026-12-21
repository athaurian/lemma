---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 206
question_label: "8.4 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "linear-transformations"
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
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(e) determine whether the statement is true or false, and justify your answer.

a. If the matrix of a linear transformation $T : V \to W$ relative to some bases of $V$ and $W$ is $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$, then there is a nonzero vector $\mathbf{x}$ in $V$ such that $T(\mathbf{x}) = 2\mathbf{x}$.

b. If the matrix of a linear transformation $T : V \to W$ relative to bases for $V$ and $W$ is $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$, then there is a nonzero vector $\mathbf{x}$ in $V$ such that $T(\mathbf{x}) = 4\mathbf{x}$.

c. If the matrix of a linear transformation $T : V \to W$ relative to certain bases for $V$ and $W$ is $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$, then $T$ is one-to-one.

d. If $S : V \to V$ and $T : V \to V$ are linear operators and $B$ is a basis for $V$, then the matrix of $S \circ T$ relative to $B$ is $[T]_B[S]_B$.

e. If $T : V \to V$ is an invertible linear operator and $B$ is a basis for $V$, then the matrix for $T^{-1}$ relative to $B$ is $[T]_B^{-1}$.

## Hint

Eigenvalues of a matrix are invariant under change of basis, and the matrix of a composition is the product of the matrices in the order of composition.

## Solution

**a. True.** $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix} - 2I = \begin{bmatrix} 0 & 4 \\ 0 & 1 \end{bmatrix}$ is singular, so $\lambda = 2$ is an eigenvalue and there is an eigenvector with $T(\mathbf{x}) = 2\mathbf{x}$.

**b. False.** $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix} - 4I = \begin{bmatrix} -2 & 4 \\ 0 & -1 \end{bmatrix}$ has determinant $2 \neq 0$, so $4$ is not an eigenvalue.

**c. True.** $\det\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix} = 3-8 = -5 \neq 0$, so the matrix (and hence $T$) is invertible and $T$ is one-to-one.

**d. False.** The matrix of $S \circ T$ is $[S]_B[T]_B$, in the order of composition, and matrix products do not commute in general.

**e. True.** $[T^{-1}]_B[T]_B = [T^{-1} \circ T]_B = [I]_B = I$, so $[T^{-1}]_B = [T]_B^{-1}$.
