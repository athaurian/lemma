---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q011"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 11
question_label: "4.9 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q011.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11-14 find the dimensions and bases for the four fundamental spaces of the matrix.

11. $A = \begin{bmatrix} 1 & 4 \\ 0 & 3 \\ -9 & 0 \end{bmatrix}$

## Hint

The four fundamental spaces are the row space, column space and the two null spaces of $A$ and $A^T$. Row reduce $A$ to get the row and null spaces, and take pivot columns for the column space.

## Solution

Row reduce:
$$\begin{bmatrix} 1 & 4 \\ 0 & 3 \\ -9 & 0 \end{bmatrix} \to \begin{bmatrix} 1 & 4 \\ 0 & 3 \\ 0 & 36 \end{bmatrix} \to \begin{bmatrix} 1 & 4 \\ 0 & 3 \\ 0 & 0 \end{bmatrix} \to \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}.$$
The rank is 2, so the nullity is $2 - 2 = 0$ and the left nullity is $3 - 2 = 1$.

- **Row space:** dimension 2, basis $\{(1, 4),\ (0, 3)\}$.
- **Column space:** dimension 2, basis $\left\{\begin{bmatrix} 1 \\ 0 \\ -9 \end{bmatrix},\ \begin{bmatrix} 4 \\ 3 \\ 0 \end{bmatrix}\right\}$.
- **Null space:** dimension 0, basis $\emptyset$ (it is $\{\mathbf{0}\}$).
- **Null space of $A^T$:** dimension 1. Solve $A^T\mathbf{y} = \mathbf{0}$, that is $y_1 - 9y_3 = 0$ and $4y_1 + 3y_2 = 0$. With $y_3 = 1$ this gives $y_1 = 9$ and $y_2 = -12$, so a basis is $\left\{\begin{bmatrix} 9 \\ -12 \\ 1 \end{bmatrix}\right\}$.

Check: $2 + 0 = 2$ columns and $2 + 1 = 3$ rows.
