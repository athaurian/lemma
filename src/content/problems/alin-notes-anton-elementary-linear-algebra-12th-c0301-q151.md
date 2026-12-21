---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 151
question_label: "5.2 Exercise T3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q151.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Theorem 5.2.1 to show that the following matrix is not diagonalizable.

$$A = \begin{bmatrix} -10 & 11 & -6 \\ -15 & 16 & -10 \\ -3 & 3 & -2 \end{bmatrix}$$

## Hint

Find the eigenvalues, then show that the repeated eigenvalue has an eigenspace of dimension smaller than its algebraic multiplicity.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -10 - \lambda & 11 & -6 \\ -15 & 16 - \lambda & -10 \\ -3 & 3 & -2 - \lambda \end{vmatrix} = (2 - \lambda)(1 - \lambda)^2,$$

so the eigenvalues are $\lambda = 2$ (algebraic multiplicity $1$) and $\lambda = 1$ (algebraic multiplicity $2$).

For $\lambda = 1$:

$$A - I = \begin{bmatrix} -11 & 11 & -6 \\ -15 & 15 & -10 \\ -3 & 3 & -3 \end{bmatrix} \to \begin{bmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $2$. Hence

$$\dim E_1 = 3 - 2 = 1 < 2 = \text{algebraic multiplicity of } 1.$$

The eigenspace for $\lambda = 2$ has dimension $1$, so the total number of linearly independent eigenvectors is $1 + 1 = 2$, fewer than the size $3$ of the matrix. By Theorem 5.2.1, $A$ is not diagonalizable.
