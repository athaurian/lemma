---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 203
question_label: "5.4 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q203.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q195"
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q197"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 14-15, a mapping $L: C^{\infty}(-\infty, \infty) \to C^{\infty}(-\infty, \infty)$ is given.

a. Show that $L$ is a linear operator.

b. Use the ideas in Exercises 7 and 9 to solve the differential equation $L(y) = 0$.

15. $L(y) = y''' - 2y'' - y' + 2y$

## Hint

For part (b), set $y_1 = y$, $y_2 = y'$, and $y_3 = y''$, then solve the resulting $3 \times 3$ system.

## Solution

a. Differentiating is linear, so for functions $y_1, y_2$ and scalars $c, d$,
$$L(cy_1 + dy_2) = c\bigl(y_1''' - 2y_1'' - y_1' + 2y_1\bigr) + d\bigl(y_2''' - 2y_2'' - y_2' + 2y_2\bigr) = cL(y_1) + dL(y_2).$$
So $L$ is a linear operator.

b. Set $y_1 = y$, $y_2 = y'$, and $y_3 = y''$. Then
$$y_1' = y_2, \qquad y_2' = y_3, \qquad y_3' = y''' = 2y_3 + y_2 - 2y_1,$$
so the system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 1 & 2 \end{bmatrix}.$$
Its characteristic polynomial is $\lambda^3 - 2\lambda^2 - \lambda + 2 = (\lambda - 2)(\lambda - 1)(\lambda + 1)$, so the eigenvalues are $2$, $1$, and $-1$.

Solving $(A - \lambda I)x = 0$ gives the eigenvectors
$$\lambda = 2: \begin{bmatrix} 1 \\ 2 \\ 4 \end{bmatrix}, \qquad \lambda = 1: \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \qquad \lambda = -1: \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}.$$
Hence the solution of the system is
$$y_1 = c_1 e^{2x} + c_2 e^{x} + c_3 e^{-x}, \quad y_2 = 2c_1 e^{2x} + c_2 e^{x} - c_3 e^{-x}, \quad y_3 = 4c_1 e^{2x} + c_2 e^{x} + c_3 e^{-x},$$
and the solution of the differential equation is
$$y = y_1 = c_1 e^{2x} + c_2 e^{x} + c_3 e^{-x}.$$
