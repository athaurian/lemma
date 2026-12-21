---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 86
question_label: "8.1 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q86.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the basis $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ for $\mathbb{R}^{3}$, where $\mathbf{v}_1 = (1,2,1)$, $\mathbf{v}_2 = (2,9,0)$, and $\mathbf{v}_3 = (3,3,4)$, and let $T : \mathbb{R}^{3} \to \mathbb{R}^{2}$ be the linear transformation for which
$$T(\mathbf{v}_1) = (1,0), \quad T(\mathbf{v}_2) = (-1,1), \quad T(\mathbf{v}_3) = (0,1).$$
Find a formula for $T(x_1, x_2, x_3)$, and use that formula to find $T(7,13,7)$.

## Hint

The coordinate matrix $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 9 & 3 \\ 1 & 0 & 4 \end{bmatrix}$ has inverse $\begin{bmatrix} -36 & 8 & 21 \\ 5 & -1 & -3 \\ 9 & -2 & -5 \end{bmatrix}$.

## Solution

Writing $(x_1,x_2,x_3) = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ and inverting the coordinate matrix,
$$\begin{bmatrix} c_1 \\ c_2 \\ c_3 \end{bmatrix} = \begin{bmatrix} -36 & 8 & 21 \\ 5 & -1 & -3 \\ 9 & -2 & -5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$
Then $T = c_1(1,0) + c_2(-1,1) + c_3(0,1) = (c_1-c_2,\ c_2+c_3)$, so
$$T(x_1,x_2,x_3) = (-41x_1+9x_2+24x_3,\ 14x_1-3x_2-8x_3).$$
In particular,
$$T(7,13,7) = (-287+117+168,\ 98-39-56) = (-2,\ 3).$$
