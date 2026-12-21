---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 150
question_label: "5.2 Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q150.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Use Theorem 5.2.1 to show that the following matrix is diagonalizable.

$$A = \begin{bmatrix} -13 & -60 & -60 \\ 10 & 42 & 40 \\ -5 & -20 & -18 \end{bmatrix}$$

b. Find a matrix $P$ that diagonalizes $A$.

c. Use the method of Example 6 to compute $A^{10}$, and check your result by computing $A^{10}$ directly.

## Hint

Theorem 5.2.1 says that $A$ is diagonalizable exactly when it has $n$ linearly independent eigenvectors. Count the dimensions of the eigenspaces for the repeated eigenvalue.

## Solution

a. The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -13 - \lambda & -60 & -60 \\ 10 & 42 - \lambda & 40 \\ -5 & -20 & -18 - \lambda \end{vmatrix} = (7 - \lambda)(2 - \lambda)^2,$$

so the eigenvalues are $\lambda = 7$ (algebraic multiplicity $1$) and $\lambda = 2$ (algebraic multiplicity $2$).

For $\lambda = 2$:

$$A - 2I = \begin{bmatrix} -15 & -60 & -60 \\ 10 & 40 & 40 \\ -5 & -20 & -20 \end{bmatrix} \to \begin{bmatrix} 1 & 4 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $1$. Hence the eigenspace for $\lambda = 2$ has dimension $3 - 1 = 2$, with basis $(-4, 1, 0)$ and $(-4, 0, 1)$.

For $\lambda = 7$:

$$A - 7I = \begin{bmatrix} -20 & -60 & -60 \\ 10 & 35 & 40 \\ -5 & -20 & -25 \end{bmatrix} \to \begin{bmatrix} 1 & 3 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $2$, so the eigenspace for $\lambda = 7$ has dimension $1$, with basis $(3, -2, 1)$.

The geometric multiplicities $2$ and $1$ add up to $3$, so $A$ has three linearly independent eigenvectors and is diagonalizable by Theorem 5.2.1.

b. Taking the eigenvectors as columns,

$$P = \begin{bmatrix} 3 & -4 & -4 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$

c. By Example 6's method, $A^{10} = PD^{10}P^{-1}$ with $D = \operatorname{diag}(7, 2, 2)$:

$$A^{10} = P\begin{bmatrix} 7^{10} & 0 & 0 \\ 0 & 2^{10} & 0 \\ 0 & 0 & 2^{10} \end{bmatrix}P^{-1}.$$

Since $7^{10} = 282475249$ and $2^{10} = 1024$,

$$A^{10} = \begin{bmatrix} -847421651 & -3389690700 & -3389690700 \\ 564948450 & 2259794824 & 2259793800 \\ -282474225 & -1129896900 & -1129895876 \end{bmatrix}.$$

Computing $A^{10}$ directly by repeated multiplication gives the same matrix, so the result checks.
