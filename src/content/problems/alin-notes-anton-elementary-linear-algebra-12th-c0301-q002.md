---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q002"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 2
question_label: "4.9 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q002.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1-2, find the rank and nullity of the matrix $A$ by reducing it to row echelon form.

2. a. $A = \begin{bmatrix} 1 & 0 & -2 & 1 & 0 \\ 0 & -1 & -3 & 1 & 3 \\ -2 & -1 & 1 & -1 & 3 \\ 0 & 1 & 3 & 0 & -4 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 3 & 1 & 3 \\ 0 & 1 & 1 & 0 \\ -3 & 0 & 6 & -1 \\ 3 & 4 & -2 & 1 \\ 2 & 0 & -4 & -2 \end{bmatrix}$

## Hint

Reduce each matrix to row echelon form, count the nonzero rows for the rank, and use $\operatorname{nullity}(A) = n - \operatorname{rank}(A)$ where $n$ is the number of columns.

## Solution

**a.** Replace $R_3$ by $R_3 + 2R_1 = \begin{bmatrix} 0 & -1 & -3 & 1 & 3 \end{bmatrix}$, which equals $R_2$, so $R_3 - R_2$ is zero. Replace $R_4$ by $R_4 + R_2 = \begin{bmatrix} 0 & 0 & 0 & 1 & -1 \end{bmatrix}$. A row echelon form is
$$\begin{bmatrix} 1 & 0 & -2 & 1 & 0 \\ 0 & -1 & -3 & 1 & 3 \\ 0 & 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
It has three nonzero rows, so $\operatorname{rank}(A) = 3$ and $\operatorname{nullity}(A) = 5 - 3 = 2$.

**b.** Replace $R_3$ by $R_3 + 3R_1 = \begin{bmatrix} 0 & 9 & 9 & 8 \end{bmatrix}$, $R_4$ by $R_4 - 3R_1 = \begin{bmatrix} 0 & -5 & -5 & -8 \end{bmatrix}$, and $R_5$ by $R_5 - 2R_1 = \begin{bmatrix} 0 & -6 & -6 & -8 \end{bmatrix}$. Then use $R_2 = \begin{bmatrix} 0 & 1 & 1 & 0 \end{bmatrix}$: $R_3 - 9R_2 = \begin{bmatrix} 0 & 0 & 0 & 8 \end{bmatrix}$, $R_4 + 5R_2 = \begin{bmatrix} 0 & 0 & 0 & -8 \end{bmatrix}$, and $R_5 + 6R_2 = \begin{bmatrix} 0 & 0 & 0 & -8 \end{bmatrix}$. A row echelon form is
$$\begin{bmatrix} 1 & 3 & 1 & 3 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 8 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
It has three nonzero rows, so $\operatorname{rank}(A) = 3$ and $\operatorname{nullity}(A) = 4 - 3 = 1$.
