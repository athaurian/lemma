---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 192
question_label: "5.4 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q192.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. Solve the system
$$\begin{aligned} y_1' &= 4y_1 + 2y_2 + 2y_3 \\ y_2' &= 2y_1 + 4y_2 + 2y_3 \\ y_3' &= 2y_1 + 2y_2 + 4y_3 \end{aligned}$$

## Hint

The coefficient matrix is symmetric, so it is diagonalizable. Its eigenvalues are easy to guess from the pattern of the entries.

## Solution

The system is $y' = Ay$ with
$$A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix} = 2I + 2J, \qquad J = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}.$$

The matrix $J$ has eigenvalues $3$ (eigenvector $\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$) and $0$ with multiplicity $2$ (any nonzero vector whose entries sum to $0$). Hence $A = 2I + 2J$ has eigenvalues
$$\lambda_1 = 2 + 2 \cdot 3 = 8, \qquad \lambda_2 = \lambda_3 = 2 + 2 \cdot 0 = 2.$$

For $\lambda_1 = 8$:
$$(A - 8I)x = \begin{bmatrix} -4 & 2 & 2 \\ 2 & -4 & 2 \\ 2 & 2 & -4 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$

For $\lambda = 2$, $A - 2I = 2J$, so the eigenspace is $x_1 + x_2 + x_3 = 0$, with basis
$$\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}, \quad \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}.$$

Therefore the general solution is
$$\begin{bmatrix} y_1 \\ y_2 \\ y_3 \end{bmatrix} = c_1 e^{8x}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} + c_2 e^{2x}\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + c_3 e^{2x}\begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}.$$
