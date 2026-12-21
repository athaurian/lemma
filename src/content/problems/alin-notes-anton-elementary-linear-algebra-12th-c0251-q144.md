---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 144
question_label: "4.8 Exercise 25"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q144.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the linear systems
$$\begin{bmatrix} 3 & 2 & -1 \\ 6 & 4 & -2 \\ -3 & -2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$
and
$$\begin{bmatrix} 3 & 2 & -1 \\ 6 & 4 & -2 \\ -3 & -2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2 \\ 4 \\ -2 \end{bmatrix}.$$

a. Find a general solution of the homogeneous system.

b. Confirm that $x_1 = 1$, $x_2 = 0$, $x_3 = 1$ is a solution of the nonhomogeneous system.

c. Use the results in parts (a) and (b) to find a general solution of the nonhomogeneous system.

d. Check your result in part (c) by solving the nonhomogeneous system directly.

## Hint

All three rows are multiples of $(3, 2, -1)$, so the homogeneous system is one equation in three unknowns.

## Solution

**a.** The second and third rows are $2$ times and $-1$ times the first, so the system is $3x_1 + 2x_2 - x_3 = 0$, that is, $x_3 = 3x_1 + 2x_2$. Thus
$$\mathbf{x} = s\begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix} + t\begin{bmatrix} 0 \\ 1 \\ 2 \end{bmatrix}.$$

**b.** $A(1, 0, 1) = (3 - 1, 6 - 2, -3 + 1) = (2, 4, -2)$, as required.

**c.** By Theorem 4.8.2 the general solution of the nonhomogeneous system is
$$\mathbf{x} = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} + s\begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix} + t\begin{bmatrix} 0 \\ 1 \\ 2 \end{bmatrix}.$$

**d.** Directly, the augmented system reduces to $3x_1 + 2x_2 - x_3 = 2$, that is, $x_3 = 3x_1 + 2x_2 - 2$. Setting $x_1 = s$, $x_2 = t$ gives $\mathbf{x} = (s, t, 3s + 2t - 2)$, which is the same set as in part (c) (take $s = 1 + \sigma$, $t = \tau$).
