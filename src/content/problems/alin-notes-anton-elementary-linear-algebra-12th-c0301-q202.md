---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 202
question_label: "5.4 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q202.py"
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

14. $L(y) = y'' + 2y' - 3y$

## Hint

Differentiation is linear, so a combination of derivatives is a linear operator. For part (b), convert $L(y) = 0$ into a first-order system.

## Solution

a. For functions $y_1, y_2$ and scalars $c, d$,
$$L(cy_1 + dy_2) = (cy_1 + dy_2)'' + 2(cy_1 + dy_2)' - 3(cy_1 + dy_2).$$
Using $(cy_1 + dy_2)'' = cy_1'' + dy_2''$ and the analogous formula for the first derivative,
$$L(cy_1 + dy_2) = c(y_1'' + 2y_1' - 3y_1) + d(y_2'' + 2y_2' - 3y_2) = cL(y_1) + dL(y_2).$$
So $L$ is a linear operator.

b. Set $y_1 = y$ and $y_2 = y'$. Then $y_1' = y_2$, and from $y'' = 3y - 2y'$ we get $y_2' = 3y_1 - 2y_2$. The system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1 \\ 3 & -2 \end{bmatrix}.$$
Its characteristic polynomial is $\lambda^2 + 2\lambda - 3 = (\lambda - 1)(\lambda + 3)$, so the eigenvalues are $1$ and $-3$. Therefore
$$y = y_1 = c_1 e^{x} + c_2 e^{-3x},$$
which is the general solution of $y'' + 2y' - 3y = 0$.
