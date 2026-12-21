---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q001"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 1
question_label: "4.9 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q001.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1-2, find the rank and nullity of the matrix $A$ by reducing it to row echelon form.

1. a. $A = \begin{bmatrix} 1 & 2 & -1 & 1 \\ 2 & 4 & -2 & 2 \\ 3 & 6 & -3 & 3 \\ 4 & 8 & -4 & 4 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & -2 & 2 & 3 & -1 \\ -3 & 6 & -1 & 1 & -7 \\ 2 & -4 & 5 & 8 & -4 \end{bmatrix}$

## Hint

The rank is the number of nonzero rows in any row echelon form, and the nullity is the number of columns minus the rank (Theorem 4.9.2, Formula (4)).

## Solution

**a.** Subtract multiples of the first row: $R_2 - 2R_1$, $R_3 - 3R_1$, and $R_4 - 4R_1$ all give the zero row. A row echelon form is
$$\begin{bmatrix} 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
It has one nonzero row, so $\operatorname{rank}(A) = 1$. Since $n = 4$, $\operatorname{nullity}(A) = 4 - 1 = 3$.

**b.** Replace $R_2$ by $R_2 + 3R_1 = \begin{bmatrix} 0 & 0 & 5 & 10 & -10 \end{bmatrix}$ and $R_3$ by $R_3 - 2R_1 = \begin{bmatrix} 0 & 0 & 1 & 2 & -2 \end{bmatrix}$. Dividing $R_2$ by 5 gives $\begin{bmatrix} 0 & 0 & 1 & 2 & -2 \end{bmatrix}$, equal to $R_3$, so subtracting clears $R_3$. Then $R_1 - 2R_2$ gives $\begin{bmatrix} 1 & -2 & 0 & -1 & 3 \end{bmatrix}$. A row echelon form is
$$\begin{bmatrix} 1 & -2 & 0 & -1 & 3 \\ 0 & 0 & 1 & 2 & -2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
It has two nonzero rows, so $\operatorname{rank}(A) = 2$. Since $n = 5$, $\operatorname{nullity}(A) = 5 - 2 = 3$.
