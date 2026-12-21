---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q061"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 61
question_label: "Chapter 4 Supplementary Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q061.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Various advanced texts in linear algebra prove the following determinant criterion for rank: The rank of a matrix $A$ is $r$ if and only if $A$ has some $r \times r$ submatrix with a nonzero determinant, and all square submatrices of larger size have determinant zero. [Note: A submatrix of $A$ is any matrix obtained by deleting rows or columns of $A$. The matrix $A$ itself is also considered to be a submatrix of $A$.] In each part, use this criterion to find the rank of the matrix.

a. $\begin{bmatrix} 1 & 2 & 0 \\ 2 & 4 & -1 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{bmatrix}$

c. $\begin{bmatrix} 1 & 0 & 1 \\ 2 & -1 & 3 \\ 3 & -1 & 4 \end{bmatrix}$

d. $\begin{bmatrix} 1 & -1 & 2 & 0 \\ 3 & 1 & 0 & 0 \\ -1 & 2 & 4 & 0 \end{bmatrix}$

## Hint

Look for the largest square submatrix with a nonzero determinant. A full-size determinant that vanishes lowers the rank by one.

## Solution

**a.** The $2 \times 2$ submatrix from rows $1, 2$ and columns $1, 3$ is $\begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix}$, with determinant $-1 \neq 0$. The matrix has only two rows, so no $3 \times 3$ submatrix exists. The rank is $2$.

**b.** Every $2 \times 2$ submatrix has determinant $0$, for example $\begin{vmatrix} 1 & 2 \\ 2 & 4 \end{vmatrix} = 0$, because the second row is twice the first. But the $1 \times 1$ submatrix $[1]$ has nonzero determinant. The rank is $1$.

**c.** The determinant of the whole matrix is
$$\begin{vmatrix} 1 & 0 & 1 \\ 2 & -1 & 3 \\ 3 & -1 & 4 \end{vmatrix} = 1(-4 + 3) - 0 + 1(-2 + 3) = 0,$$
but the $2 \times 2$ submatrix from rows $1, 2$ and columns $1, 2$ is $\begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix}$, with determinant $-1 \neq 0$. The rank is $2$.

**d.** The $3 \times 3$ submatrix formed by columns $1, 2, 3$ has determinant
$$\begin{vmatrix} 1 & -1 & 2 \\ 3 & 1 & 0 \\ -1 & 2 & 4 \end{vmatrix} = 1(4) - (-1)(12) + 2(6 + 1) = 4 + 12 + 14 = 30 \neq 0.$$
The matrix has only three rows, so the rank is $3$.
