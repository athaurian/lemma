---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 195
question_label: "5.4 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q195.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Sometimes it is possible to solve a single higher-order linear differential equation with constant coefficients by expressing it as a system and applying the methods of this section. For the differential equation $y'' - y' - 6y = 0$, show that the substitutions $y_1 = y$ and $y_2 = y'$ lead to the system
$$\begin{aligned} y_1' &= y_2 \\ y_2' &= 6y_1 + y_2 \end{aligned}$$
Solve this system, and use the result to solve the original differential equation.

## Hint

With $y_2 = y'$ you have $y'' = y_2'$, and the differential equation expresses $y_2'$ in terms of $y_1$ and $y_2$.

## Solution

Set $y_1 = y$ and $y_2 = y'$. Then $y_1' = y' = y_2$, and from $y'' = y' + 6y$ we get $y_2' = y_2 + 6y_1$. So the system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1 \\ 6 & 1 \end{bmatrix}.$$

Its characteristic polynomial is
$$\det(A - \lambda I) = \lambda^2 - \lambda - 6 = (\lambda - 3)(\lambda + 2),$$
so the eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = -2$.

For $\lambda_1 = 3$:
$$(A - 3I)x = \begin{bmatrix} -3 & 1 \\ 6 & -2 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ 3 \end{bmatrix}.$$

For $\lambda_2 = -2$:
$$(A + 2I)x = \begin{bmatrix} 2 & 1 \\ 6 & 3 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ -2 \end{bmatrix}.$$

The solution of the system is
$$y_1 = c_1 e^{3x} + c_2 e^{-2x}, \qquad y_2 = 3c_1 e^{3x} - 2c_2 e^{-2x}.$$

Since $y = y_1$, the original differential equation has the solution
$$y = c_1 e^{3x} + c_2 e^{-2x}.$$
Indeed, $y'' - y' - 6y = (9c_1 e^{3x} + 4c_2 e^{-2x}) - (3c_1 e^{3x} - 2c_2 e^{-2x}) - 6(c_1 e^{3x} + c_2 e^{-2x}) = 0$.
