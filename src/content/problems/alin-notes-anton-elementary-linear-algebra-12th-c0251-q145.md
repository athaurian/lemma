---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 145
question_label: "4.8 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q145.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the linear systems
$$\begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 4 \\ 1 & -7 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$
and
$$\begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 4 \\ 1 & -7 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2 \\ 7 \\ -1 \end{bmatrix}.$$

a. Find a general solution of the homogeneous system.

b. Confirm that $x_1 = 1$, $x_2 = 1$, $x_3 = 1$ is a solution of the nonhomogeneous system.

c. Use the results in parts (a) and (b) to find a general solution of the nonhomogeneous system.

d. Check your result in part (c) by solving the nonhomogeneous system directly.

## Hint

Reduce the coefficient matrix once. Its null space has one parameter, and the particular solution is given.

## Solution

**a.** Reducing gives $x_1 = -\frac{11}{5}x_3$, $x_2 = \frac{2}{5}x_3$, so the homogeneous general solution is
$$\mathbf{x} = t\begin{bmatrix} -11 \\ 2 \\ 5 \end{bmatrix}.$$

**b.** $A(1, 1, 1) = (1 - 2 + 3, 2 + 1 + 4, 1 - 7 + 5) = (2, 7, -1)$, as required.

**c.** By Theorem 4.8.2,
$$\mathbf{x} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} + t\begin{bmatrix} -11 \\ 2 \\ 5 \end{bmatrix}.$$

**d.** Directly, the augmented system reduces to
$$x_1 + \tfrac{11}{5}x_3 = \tfrac{16}{5}, \qquad x_2 - \tfrac{2}{5}x_3 = \tfrac{3}{5},$$
whose solution is $\mathbf{x} = \left(\tfrac{16}{5}, \tfrac{3}{5}, 0\right) + t\left(-\tfrac{11}{5}, \tfrac{2}{5}, 1\right)$. With $t$ replaced by $t + 1$ this is $(1, 1, 1) + t(-11, 2, 5)$, the same set as in part (c).
