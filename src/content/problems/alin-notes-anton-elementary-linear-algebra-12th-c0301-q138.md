---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 138
question_label: "5.2 Exercise 32"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

$$T(x_1, x_2, x_3) = (8x_1 + 3x_2 - 4x_3,\ -3x_1 + x_2 + 3x_3,\ 4x_1 + 3x_2)$$

## Hint

The columns of the standard matrix are $T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$, and $T(\mathbf{e}_3)$. For the repeated eigenvalue, compare its algebraic multiplicity with the nullity of $A - \lambda I$.

## Solution

Applying $T$ to the standard basis vectors,

$$T(\mathbf{e}_1) = (8, -3, 4), \qquad T(\mathbf{e}_2) = (3, 1, 3), \qquad T(\mathbf{e}_3) = (-4, 3, 0),$$

so

$$A = \begin{bmatrix} 8 & 3 & -4 \\ -3 & 1 & 3 \\ 4 & 3 & 0 \end{bmatrix}.$$

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} 8 - \lambda & 3 & -4 \\ -3 & 1 - \lambda & 3 \\ 4 & 3 & -\lambda \end{vmatrix} = (1 - \lambda)(4 - \lambda)^2,$$

so the eigenvalues are $\lambda = 1$ (algebraic multiplicity $1$) and $\lambda = 4$ (algebraic multiplicity $2$).

For $\lambda = 4$:

$$A - 4I = \begin{bmatrix} 4 & 3 & -4 \\ -3 & -3 & 3 \\ 4 & 3 & -4 \end{bmatrix} \to \begin{bmatrix} 1 & 1 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

which has rank $2$. Hence the geometric multiplicity of $\lambda = 4$ is $3 - 2 = 1$, smaller than its algebraic multiplicity $2$.

Since the geometric multiplicity of $\lambda = 4$ is smaller than its algebraic multiplicity, $A$ is not diagonalizable.
