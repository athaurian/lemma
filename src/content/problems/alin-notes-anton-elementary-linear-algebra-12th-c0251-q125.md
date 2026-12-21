---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 125
question_label: "4.8 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $x_1 = -1$, $x_2 = 2$, $x_3 = 4$, $x_4 = -3$ is a solution of a nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$ and that the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$ is given by the formulas
$$x_1 = -3r + 4s, \quad x_2 = r - s, \quad x_3 = r, \quad x_4 = s.$$

a. Find a vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

b. Find a vector form of the general solution of $A\mathbf{x} = \mathbf{b}$.

## Hint

Split the formulas into the part for $r$ and the part for $s$, then add the particular solution.

## Solution

**a.**
$$\mathbf{x} = \begin{bmatrix} -3r + 4s \\ r - s \\ r \\ s \end{bmatrix} = r\begin{bmatrix} -3 \\ 1 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 4 \\ -1 \\ 0 \\ 1 \end{bmatrix}.$$

**b.** With $\mathbf{x}_0 = (-1, 2, 4, -3)$,
$$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 4 \\ -3 \end{bmatrix} + r\begin{bmatrix} -3 \\ 1 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 4 \\ -1 \\ 0 \\ 1 \end{bmatrix}.$$
