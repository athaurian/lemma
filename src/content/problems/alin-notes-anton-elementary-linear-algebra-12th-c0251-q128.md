---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 128
question_label: "4.8 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, find bases for the null space and row space of $A$.

a. $A = \begin{bmatrix} 1 & -1 & 3 \\ 5 & -4 & -4 \\ 7 & -6 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 2 & 0 & -1 \\ 4 & 0 & -2 \\ 0 & 0 & 0 \end{bmatrix}$

## Hint

Reduce $A$ to row echelon form. The nonzero rows give a basis for the row space, and solving $A\mathbf{x} = \mathbf{0}$ gives a basis for the null space.

## Solution

**a.** Reducing $A$ gives the row echelon form $\begin{bmatrix} 1 & -1 & 3 \\ 0 & 1 & -19 \end{bmatrix}$ (the third row is a combination of the first two), so a basis for the row space is $\{(1, -1, 3), (0, 1, -19)\}$. Solving $A\mathbf{x} = \mathbf{0}$ gives $x_3 = t$, $x_2 = 19t$, $x_1 = 16t$, so a basis for the null space is $\{(16, 19, 1)\}$.

**b.** The second row is twice the first and the third is zero, so a basis for the row space is $\{(2, 0, -1)\}$. From $2x_1 - x_3 = 0$ we get $\mathbf{x} = s(0, 1, 0) + t(1, 0, 2)$, so a basis for the null space is $\{(0, 1, 0), (1, 0, 2)\}$.
