---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q013"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 13
question_label: "4.9 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q013.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11-14 find the dimensions and bases for the four fundamental spaces of the matrix.

13. $A = \begin{bmatrix} 0 & -1 & -4 \\ -1 & 0 & -4 \\ -2 & 3 & 4 \end{bmatrix}$

## Hint

Row reduce $A$ to get the row and null spaces, take pivot columns of $A$ for the column space, and solve $A^T\mathbf{y} = \mathbf{0}$ for the null space of $A^T$.

## Solution

Row reduce:
$$\begin{bmatrix} 0 & -1 & -4 \\ -1 & 0 & -4 \\ -2 & 3 & 4 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & 4 \\ 0 & 1 & 4 \\ 0 & 0 & 0 \end{bmatrix}.$$
The rank is 2, so the nullity is $3 - 2 = 1$ and the left nullity is $3 - 2 = 1$.

- **Row space:** dimension 2, basis $\{(1, 0, 4),\ (0, 1, 4)\}$.
- **Column space:** dimension 2, basis $\left\{\begin{bmatrix} 0 \\ -1 \\ -2 \end{bmatrix},\ \begin{bmatrix} -1 \\ 0 \\ 3 \end{bmatrix}\right\}$ (the pivot columns of $A$).
- **Null space:** dimension 1. From $x_1 + 4x_3 = 0$ and $x_2 + 4x_3 = 0$, a basis is $\left\{\begin{bmatrix} -4 \\ -4 \\ 1 \end{bmatrix}\right\}$.
- **Null space of $A^T$:** dimension 1. Since $R_3 = -3R_1 + 2R_2$ for the rows of $A$ (equivalently, $-3R_1 + 2R_2 + R_3 = \mathbf{0}$ is the dependency), a basis is $\left\{\begin{bmatrix} 3 \\ -2 \\ 1 \end{bmatrix}\right\}$. Check: $A^T\begin{bmatrix} 3 \\ -2 \\ 1 \end{bmatrix} = 3\begin{bmatrix} 0 \\ -1 \\ -4 \end{bmatrix} - 2\begin{bmatrix} -1 \\ 0 \\ -4 \end{bmatrix} + \begin{bmatrix} -2 \\ 3 \\ 4 \end{bmatrix} = \mathbf{0}$.

Check: $2 + 1 = 3$ in both $\mathbb{R}^3$.
