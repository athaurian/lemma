---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 155
question_label: "4.8 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the column space of
$$A = \begin{bmatrix} 3 & 9 & -2 & 8 & 6 & 18 & 6 \\ 3 & 9 & -7 & -2 & 6 & -3 & -1 \\ 2 & 6 & 5 & 18 & 4 & 33 & 11 \\ 1 & 3 & -2 & 0 & 2 & 6 & 2 \end{bmatrix}$$
that consists of column vectors of $A$.

## Hint

Reduce $A$ to row echelon form and identify the pivot columns. The corresponding columns of $A$ (not of the reduced matrix) form the basis.

## Solution

The reduced row echelon form of $A$ is
$$\begin{bmatrix} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac{1}{3} \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so the pivot columns are $1$, $3$, and $6$. A basis for the column space consisting of columns of $A$ is
$$\left\{\begin{bmatrix} 3 \\ 3 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} -2 \\ -7 \\ 5 \\ -2 \end{bmatrix}, \begin{bmatrix} 18 \\ -3 \\ 33 \\ 6 \end{bmatrix}\right\}.$$
