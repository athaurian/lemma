---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 127
question_label: "4.8 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q127.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, find the vector form of the general solution of the linear system $A\mathbf{x} = \mathbf{b}$, and then use that result to find the vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

a. $\begin{aligned} x_1 - 2x_2 + x_3 + 2x_4 &= -1 \\ 2x_1 - 4x_2 + 2x_3 + 4x_4 &= -2 \\ -x_1 + 2x_2 - x_3 - 2x_4 &= 1 \\ 3x_1 - 6x_2 + 3x_3 + 6x_4 &= -3 \end{aligned}$

b. $\begin{aligned} x_1 + 2x_2 - 3x_3 + x_4 &= 4 \\ -2x_1 + x_2 + 2x_3 + x_4 &= -1 \\ -x_1 + 3x_2 - x_3 + 2x_4 &= 3 \\ 4x_1 - 7x_2 \qquad - 5x_4 &= -5 \end{aligned}$

## Hint

In (a) all equations are multiples of the first. In (b) reduce the augmented matrix.

## Solution

**a.** Every equation is a multiple of the first, so $x_1 = -1 + 2x_2 - x_3 - 2x_4$. With $x_2 = s$, $x_3 = t$, $x_4 = u$,
$$\mathbf{x} = \begin{bmatrix} -1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + u\begin{bmatrix} -2 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$
The general solution of $A\mathbf{x} = \mathbf{0}$ is the part with parameters,
$$s\begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + u\begin{bmatrix} -2 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$

**b.** Reducing the augmented matrix gives rank $2$ and the general solution
$$\mathbf{x} = \begin{bmatrix} \frac{6}{5} \\ \frac{7}{5} \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} 7 \\ 4 \\ 5 \\ 0 \end{bmatrix} + t\begin{bmatrix} 1 \\ -3 \\ 0 \\ 5 \end{bmatrix}.$$
The general solution of $A\mathbf{x} = \mathbf{0}$ is
$$s\begin{bmatrix} 7 \\ 4 \\ 5 \\ 0 \end{bmatrix} + t\begin{bmatrix} 1 \\ -3 \\ 0 \\ 5 \end{bmatrix}.$$
