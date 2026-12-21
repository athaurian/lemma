---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 190
question_label: "5.4 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q190.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 341 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. a. Solve the system
$$\begin{aligned} y_1' &= y_1 + 3y_2 \\ y_2' &= 4y_1 + 5y_2 \end{aligned}$$
b. Find the solution that satisfies the conditions $y_1(0) = 2$, $y_2(0) = 1$.

## Hint

Write the system as $y' = Ay$, find a basis of eigenvectors of $A$, and fit the constants to the initial values.

## Solution

The system is $y' = Ay$ with
$$A = \begin{bmatrix} 1 & 3 \\ 4 & 5 \end{bmatrix}.$$

Its characteristic polynomial is
$$\det(A - \lambda I) = (1 - \lambda)(5 - \lambda) - 12 = \lambda^2 - 6\lambda - 7 = (\lambda - 7)(\lambda + 1),$$
so the eigenvalues are $\lambda_1 = 7$ and $\lambda_2 = -1$.

For $\lambda_1 = 7$:
$$(A - 7I)x = \begin{bmatrix} -6 & 3 \\ 4 & -2 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.$$

For $\lambda_2 = -1$:
$$(A + I)x = \begin{bmatrix} 2 & 3 \\ 4 & 6 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 3 \\ -2 \end{bmatrix}.$$

a. The general solution is
$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1 e^{7x}\begin{bmatrix} 1 \\ 2 \end{bmatrix} + c_2 e^{-x}\begin{bmatrix} 3 \\ -2 \end{bmatrix},$$
that is, $y_1 = c_1 e^{7x} + 3c_2 e^{-x}$ and $y_2 = 2c_1 e^{7x} - 2c_2 e^{-x}$.

b. At $x = 0$ the conditions give
$$c_1 + 3c_2 = 2, \qquad 2c_1 - 2c_2 = 1.$$
The first equation gives $c_1 = 2 - 3c_2$, and substituting into the second gives $4 - 8c_2 = 1$, so $c_2 = 3/8$ and $c_1 = 7/8$. Hence
$$y_1 = \frac{7}{8}e^{7x} + \frac{9}{8}e^{-x}, \qquad y_2 = \frac{7}{4}e^{7x} - \frac{3}{4}e^{-x}.$$
