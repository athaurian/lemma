---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 126
question_label: "4.8 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, find the vector form of the general solution of the linear system $A\mathbf{x} = \mathbf{b}$, and then use that result to find the vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

a. $\begin{aligned} x_1 - 3x_2 &= 1 \\ 2x_1 - 6x_2 &= 2 \end{aligned}$

b. $\begin{aligned} x_1 + x_2 + 2x_3 &= 5 \\ x_1 \qquad + x_3 &= -2 \\ 2x_1 + x_2 + 3x_3 &= 3 \end{aligned}$

## Hint

Solve for the leading variables in terms of the free variables, then read off a particular solution and the homogeneous part.

## Solution

**a.** The second equation is twice the first, so $x_1 = 1 + 3x_2$. With $x_2 = t$,
$$\mathbf{x} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 3 \\ 1 \end{bmatrix}.$$
The general solution of $A\mathbf{x} = \mathbf{0}$ is $t\begin{bmatrix} 3 \\ 1 \end{bmatrix}$.

**b.** The third equation is the sum of the first two, so only the first two matter. From $x_3 = -2 - x_1$ and $x_2 = 5 - x_1 - 2x_3 = 9 + x_1$, with $x_1 = t$,
$$\mathbf{x} = \begin{bmatrix} 0 \\ 9 \\ -2 \end{bmatrix} + t\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}.$$
The general solution of $A\mathbf{x} = \mathbf{0}$ is $t\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}$.
