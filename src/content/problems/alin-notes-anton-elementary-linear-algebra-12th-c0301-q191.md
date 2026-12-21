---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 191
question_label: "5.4 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q191.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 341 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. a. Solve the system
$$\begin{aligned} y_1' &= 4y_1 + y_3 \\ y_2' &= -2y_1 + y_2 \\ y_3' &= -2y_1 + y_3 \end{aligned}$$
b. Find the solution that satisfies the initial conditions $y_1(0) = -1$, $y_2(0) = 1$, $y_3(0) = 0$.

## Hint

The coefficient matrix is $3 \times 3$ but has three distinct eigenvalues, so a basis of eigenvectors gives the general solution.

## Solution

The system is $y' = Ay$ with
$$A = \begin{bmatrix} 4 & 0 & 1 \\ -2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}.$$

Expanding along the second column,
$$\det(A - \lambda I) = (1 - \lambda)\left[(4 - \lambda)(1 - \lambda) + 2\right] = (1 - \lambda)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, and $\lambda_3 = 3$.

For $\lambda_1 = 1$:
$$(A - I)x = \begin{bmatrix} 3 & 0 & 1 \\ -2 & 0 & 0 \\ -2 & 0 & 0 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}.$$

For $\lambda_2 = 2$:
$$(A - 2I)x = \begin{bmatrix} 2 & 0 & 1 \\ -2 & -1 & 0 \\ -2 & 0 & -1 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix}.$$

For $\lambda_3 = 3$:
$$(A - 3I)x = \begin{bmatrix} 1 & 0 & 1 \\ -2 & -2 & 0 \\ -2 & 0 & -2 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}.$$

a. The general solution is
$$\begin{bmatrix} y_1 \\ y_2 \\ y_3 \end{bmatrix} = c_1 e^{t}\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} + c_2 e^{2t}\begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix} + c_3 e^{3t}\begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix},$$
that is, $y_1 = -c_2 e^{2t} - c_3 e^{3t}$, $y_2 = c_1 e^{t} + 2c_2 e^{2t} + c_3 e^{3t}$, and $y_3 = 2c_2 e^{2t} + c_3 e^{3t}$.

b. At $t = 0$:
$$-c_2 - c_3 = -1, \qquad c_1 + 2c_2 + c_3 = 1, \qquad 2c_2 + c_3 = 0.$$
The third equation gives $c_3 = -2c_2$. Substituting into the first gives $c_2 = 1$, so $c_3 = -2$, and then the second equation gives $c_1 = 1$. Therefore
$$y_1 = e^{2t} - 2e^{3t}, \qquad y_2 = e^{t} - 2e^{2t} + 2e^{3t}, \qquad y_3 = -2e^{2t} + 2e^{3t}.$$
