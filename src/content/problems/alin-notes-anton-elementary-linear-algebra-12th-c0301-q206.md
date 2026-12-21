---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 206
question_label: "5.4 Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q206.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 343 / book p. 329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T1. a. Find the general solution of the following system by computing appropriate eigenvalues and eigenvectors.
$$\begin{aligned} y_1' &= 3y_1 + 2y_2 + 2y_3 \\ y_2' &= y_1 + 4y_2 + y_3 \\ y_3' &= -2y_1 - 4y_2 - y_3 \end{aligned}$$
b. Find the solution that satisfies the initial conditions $y_1(0) = 0$, $y_2(0) = 1$, $y_3(0) = -3$. [Technology not required.]

## Hint

The eigenvalues are three small integers, so the characteristic polynomial factors completely and each eigenspace is one-dimensional.

## Solution

The system is $y' = Ay$ with
$$A = \begin{bmatrix} 3 & 2 & 2 \\ 1 & 4 & 1 \\ -2 & -4 & -1 \end{bmatrix}.$$

Expanding $\det(A - \lambda I)$,
$$\det(A - \lambda I) = -\lambda^3 + 6\lambda^2 - 11\lambda + 6 = -(\lambda - 1)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, and $\lambda_3 = 3$.

For $\lambda_1 = 1$:
$$(A - I)x = \begin{bmatrix} 2 & 2 & 2 \\ 1 & 3 & 1 \\ -2 & -4 & -2 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}.$$

For $\lambda_2 = 2$:
$$(A - 2I)x = \begin{bmatrix} 1 & 2 & 2 \\ 1 & 2 & 1 \\ -2 & -4 & -3 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}.$$

For $\lambda_3 = 3$:
$$(A - 3I)x = \begin{bmatrix} 0 & 2 & 2 \\ 1 & 1 & 1 \\ -2 & -4 & -4 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}.$$

a. The general solution is
$$\begin{bmatrix} y_1 \\ y_2 \\ y_3 \end{bmatrix} = c_1 e^{t}\begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix} + c_2 e^{2t}\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} + c_3 e^{3t}\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}.$$

b. At $t = 0$:
$$c_1 - 2c_2 = 0, \qquad c_2 + c_3 = 1, \qquad -c_1 - c_3 = -3.$$
From the first equation $c_1 = 2c_2$. The second gives $c_3 = 1 - c_2$, and substituting into the third gives $-2c_2 - (1 - c_2) = -3$, so $c_2 = 2$, $c_1 = 4$, and $c_3 = -1$. Therefore
$$y_1 = 4e^{t} - 4e^{2t}, \qquad y_2 = 2e^{2t} - e^{3t}, \qquad y_3 = -4e^{t} + e^{3t}.$$
