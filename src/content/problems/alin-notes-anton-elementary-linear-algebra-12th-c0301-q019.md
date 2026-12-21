---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q019"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 19
question_label: "4.9 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q019.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19-20 use the method of Example 5 to find bases for the four fundamental spaces of the matrix.

19. $A = \begin{bmatrix} 0 & 2 & 8 & -7 \\ 2 & -2 & 4 & 0 \\ -3 & 4 & -2 & 5 \end{bmatrix}$

## Hint

Reduce $A$ to reduced row echelon form. The nonzero rows give a basis of the row space, the pivot columns of $A$ give a basis of the column space, the solution of $A\mathbf{x} = \mathbf{0}$ gives a basis of the null space, and the solution of $A^T\mathbf{y} = \mathbf{0}$ gives a basis of the null space of $A^T$.

## Solution

Row reduce:
$$\begin{bmatrix} 0 & 2 & 8 & -7 \\ 2 & -2 & 4 & 0 \\ -3 & 4 & -2 & 5 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & 6 & 0 \\ 0 & 1 & 4 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
The rank is 3, the nullity is $4 - 3 = 1$, and the left nullity is $3 - 3 = 0$.

- **Row space:** dimension 3, basis $\{(1, 0, 6, 0),\ (0, 1, 4, 0),\ (0, 0, 0, 1)\}$.
- **Column space:** dimension 3, with a basis formed by the pivot columns of $A$ (columns 1, 2, and 4).
$$\left\{\begin{bmatrix} 0 \\ 2 \\ -3 \end{bmatrix},\ \begin{bmatrix} 2 \\ -2 \\ 4 \end{bmatrix},\ \begin{bmatrix} -7 \\ 0 \\ 5 \end{bmatrix}\right\}.$$
- **Null space:** dimension 1. From $x_1 + 6x_3 = 0$, $x_2 + 4x_3 = 0$ and $x_4 = 0$, a basis is $\left\{\begin{bmatrix} -6 \\ -4 \\ 1 \\ 0 \end{bmatrix}\right\}$..
- **Null space of $A^T$:** dimension 0, basis $\emptyset$ (it is $\{\mathbf{0}\}$).

Check: $3 + 1 = 4$ columns and $3 + 0 = 3$ rows.
