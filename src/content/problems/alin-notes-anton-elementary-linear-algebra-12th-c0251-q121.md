---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 121
question_label: "4.8 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the product $A\mathbf{x}$ as a linear combination of the column vectors of $A$.

a. $\begin{bmatrix} -3 & 6 & 2 \\ 5 & -4 & 0 \\ 2 & 3 & -1 \\ 1 & 8 & 3 \end{bmatrix}\begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix}$

b. $\begin{bmatrix} 2 & 1 & 5 \\ 6 & 3 & -8 \end{bmatrix}\begin{bmatrix} 3 \\ 0 \\ -5 \end{bmatrix}$

## Hint

The coefficients of the combination are the entries of $\mathbf{x}$.

## Solution

**a.**
$$\begin{bmatrix} -3 & 6 & 2 \\ 5 & -4 & 0 \\ 2 & 3 & -1 \\ 1 & 8 & 3 \end{bmatrix}\begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix} = -1\begin{bmatrix} -3 \\ 5 \\ 2 \\ 1 \end{bmatrix} + 2\begin{bmatrix} 6 \\ -4 \\ 3 \\ 8 \end{bmatrix} + 5\begin{bmatrix} 2 \\ 0 \\ -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 25 \\ -13 \\ -1 \\ 30 \end{bmatrix}.$$

**b.**
$$\begin{bmatrix} 2 & 1 & 5 \\ 6 & 3 & -8 \end{bmatrix}\begin{bmatrix} 3 \\ 0 \\ -5 \end{bmatrix} = 3\begin{bmatrix} 2 \\ 6 \end{bmatrix} + 0\begin{bmatrix} 1 \\ 3 \end{bmatrix} - 5\begin{bmatrix} 5 \\ -8 \end{bmatrix} = \begin{bmatrix} -19 \\ 58 \end{bmatrix}.$$
