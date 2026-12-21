---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 118
question_label: "5.2 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

$$A = \begin{bmatrix} 19 & -9 & -6 \\ 25 & -11 & -9 \\ 17 & -9 & -4 \end{bmatrix}$$

## Hint

The repeated eigenvalue is the interesting one: compare its algebraic multiplicity with the dimension of its eigenspace.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} 19 - \lambda & -9 & -6 \\ 25 & -11 - \lambda & -9 \\ 17 & -9 & -4 - \lambda \end{vmatrix} = -(\lambda - 2)(\lambda - 1)^2.$$

So $\lambda = 1$ has algebraic multiplicity $2$ and $\lambda = 2$ has algebraic multiplicity $1$.

For $\lambda = 1$:

$$A - I = \begin{bmatrix} 18 & -9 & -6 \\ 25 & -12 & -9 \\ 17 & -9 & -5 \end{bmatrix} \to \begin{bmatrix} 3 & 0 & 2 \\ 0 & 3 & 4 \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $2$. Hence the geometric multiplicity of $\lambda = 1$ is $3 - 2 = 1$, smaller than its algebraic multiplicity $2$.

For $\lambda = 2$:

$$A - 2I = \begin{bmatrix} 17 & -9 & -6 \\ 25 & -13 & -9 \\ 17 & -9 & -6 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & -\tfrac{1}{4} \\ 0 & 1 & \tfrac{3}{4} \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $2$, so the geometric multiplicity of $\lambda = 2$ is $1$, equal to its algebraic multiplicity.

Since the geometric multiplicity of $\lambda = 1$ is less than its algebraic multiplicity, $A$ is not diagonalizable.
