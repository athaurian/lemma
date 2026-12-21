---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 124
question_label: "4.8 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $x_1 = 3$, $x_2 = 0$, $x_3 = -1$, $x_4 = 5$ is a solution of a nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$ and that the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$ is given by the formulas
$$x_1 = 5r - 2s, \quad x_2 = s, \quad x_3 = s + t, \quad x_4 = t.$$

a. Find a vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

b. Find a vector form of the general solution of $A\mathbf{x} = \mathbf{b}$.

## Hint

Use Theorem 4.8.2: the general solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_0$ plus the general solution of $A\mathbf{x} = \mathbf{0}$.

## Solution

**a.**
$$\mathbf{x} = \begin{bmatrix} 5r - 2s \\ s \\ s + t \\ t \end{bmatrix} = r\begin{bmatrix} 5 \\ 0 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}.$$

**b.** With $\mathbf{x}_0 = (3, 0, -1, 5)$,
$$\mathbf{x} = \begin{bmatrix} 3 \\ 0 \\ -1 \\ 5 \end{bmatrix} + r\begin{bmatrix} 5 \\ 0 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}.$$
