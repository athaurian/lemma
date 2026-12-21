---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 120
question_label: "4.8 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the product $A\mathbf{x}$ as a linear combination of the column vectors of $A$.

a. $\begin{bmatrix} 2 & 3 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix}$

b. $\begin{bmatrix} 4 & 0 & -1 \\ 3 & 6 & 2 \\ 0 & -1 & 4 \end{bmatrix}\begin{bmatrix} -2 \\ 3 \\ 5 \end{bmatrix}$

## Hint

$A\mathbf{x} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + \cdots$, where $\mathbf{c}_i$ are the columns of $A$.

## Solution

**a.**
$$\begin{bmatrix} 2 & 3 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1\begin{bmatrix} 2 \\ -1 \end{bmatrix} + 2\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 8 \\ 7 \end{bmatrix}.$$

**b.**
$$\begin{bmatrix} 4 & 0 & -1 \\ 3 & 6 & 2 \\ 0 & -1 & 4 \end{bmatrix}\begin{bmatrix} -2 \\ 3 \\ 5 \end{bmatrix} = -2\begin{bmatrix} 4 \\ 3 \\ 0 \end{bmatrix} + 3\begin{bmatrix} 0 \\ 6 \\ -1 \end{bmatrix} + 5\begin{bmatrix} -1 \\ 2 \\ 4 \end{bmatrix} = \begin{bmatrix} -13 \\ 22 \\ 17 \end{bmatrix}.$$
