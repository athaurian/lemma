---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 139
question_label: "5.2 Exercise 33"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

$$T(x_1, x_2, x_3) = (3x_1,\ x_2,\ x_1 - x_2)$$

## Hint

Build $A$ from the images of the standard basis vectors. Its eigenvalues turn out to be distinct, which settles diagonalizability immediately.

## Solution

Applying $T$ to the standard basis vectors,

$$T(\mathbf{e}_1) = (3, 0, 1), \qquad T(\mathbf{e}_2) = (0, 1, -1), \qquad T(\mathbf{e}_3) = (0, 0, 0),$$

so

$$A = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & -1 & 0 \end{bmatrix}.$$

Since $A$ is lower triangular, its eigenvalues are the diagonal entries:

$$\lambda_1 = 3, \qquad \lambda_2 = 1, \qquad \lambda_3 = 0.$$

They are distinct, so $A$ is diagonalizable.

Eigenvectors:

- $\lambda_1 = 3$: $(A - 3I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_1 = (3, 0, 1)$.
- $\lambda_2 = 1$: $(A - I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_2 = (0, 1, -1)$.
- $\lambda_3 = 0$: $A\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_3 = (0, 0, 1)$.

Therefore

$$P = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & -1 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
