---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q012"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 12
question_label: "4.9 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q012.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11-14 find the dimensions and bases for the four fundamental spaces of the matrix.

12. $A = \begin{bmatrix} 1 & 2 & 4 \\ 2 & 4 & 8 \end{bmatrix}$

## Hint

The second row is twice the first, so the rank is 1. Read the row and null spaces from the reduced form and take the pivot column for the column space.

## Solution

Row reduce: $R_2 - 2R_1 = \begin{bmatrix} 0 & 0 & 0 \end{bmatrix}$, so
$$\begin{bmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \end{bmatrix}$$
is the reduced form. The rank is 1, so the nullity is $3 - 1 = 2$ and the left nullity is $2 - 1 = 1$.

- **Row space:** dimension 1, basis $\{(1, 2, 4)\}$.
- **Column space:** dimension 1, basis $\left\{\begin{bmatrix} 1 \\ 2 \end{bmatrix}\right\}$.
- **Null space:** dimension 2. From $x_1 + 2x_2 + 4x_3 = 0$, a basis is $\left\{\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix},\ \begin{bmatrix} -4 \\ 0 \\ 1 \end{bmatrix}\right\}$.
- **Null space of $A^T$:** dimension 1. Solve $y_1 + 2y_2 = 0$, giving the basis $\left\{\begin{bmatrix} -2 \\ 1 \end{bmatrix}\right\}$.

Check: $1 + 2 = 3$ columns and $1 + 1 = 2$ rows.
