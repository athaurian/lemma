---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 189
question_label: "5.4 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 341 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. a. Solve the system
$$\begin{aligned} y_1' &= y_1 + 4y_2 \\ y_2' &= 2y_1 + 3y_2 \end{aligned}$$
b. Find the solution that satisfies the initial conditions $y_1(0) = 0$, $y_2(0) = 0$.

## Hint

Write the system as $y' = Ay$, then use the eigenvalues and eigenvectors of $A$ to build the general solution.

## Solution

The system is $y' = Ay$ with
$$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}.$$

Its characteristic polynomial is
$$\det(A - \lambda I) = (1 - \lambda)(3 - \lambda) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1),$$
so the eigenvalues are $\lambda_1 = 5$ and $\lambda_2 = -1$.

For $\lambda_1 = 5$, the matrix $A - 5I$ has the eigenvector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ because
$$\begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

For $\lambda_2 = -1$, the matrix $A + I$ has the eigenvector $\begin{bmatrix} -2 \\ 1 \end{bmatrix}$ because
$$\begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} -2 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

a. The general solution is
$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1 e^{5x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-x}\begin{bmatrix} -2 \\ 1 \end{bmatrix},$$
that is, $y_1 = c_1 e^{5x} - 2c_2 e^{-x}$ and $y_2 = c_1 e^{5x} + c_2 e^{-x}$.

b. At $x = 0$,
$$\begin{bmatrix} y_1(0) \\ y_2(0) \end{bmatrix} = c_1\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2\begin{bmatrix} -2 \\ 1 \end{bmatrix} = \begin{bmatrix} c_1 - 2c_2 \\ c_1 + c_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$
so $c_1 - 2c_2 = 0$ and $c_1 + c_2 = 0$. Hence $c_1 = c_2 = 0$, and the solution is
$$y_1 = 0, \qquad y_2 = 0$$
for all $x$.
