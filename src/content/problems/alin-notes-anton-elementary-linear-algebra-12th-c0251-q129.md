---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 129
question_label: "4.8 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, find bases for the null space and row space of $A$.

a. $A = \begin{bmatrix} 1 & 4 & 5 & 2 \\ 2 & 1 & 3 & 0 \\ -1 & 3 & 2 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 4 & 5 & 6 & 9 \\ 3 & -2 & 1 & 4 & -1 \\ -1 & 0 & -1 & -2 & -1 \\ 2 & 3 & 5 & 7 & 8 \end{bmatrix}$

## Hint

Use the row reduction of $A$: the nonzero rows of the reduced form give the row space, and the equations for the leading variables give the null space.

## Solution

**a.** The reduced row echelon form is
$$\begin{bmatrix} 1 & 0 & 1 & -\frac{2}{7} \\ 0 & 1 & 1 & \frac{4}{7} \\ 0 & 0 & 0 & 0 \end{bmatrix},$$
so a basis for the row space is $\{(1, 0, 1, -\frac{2}{7}), (0, 1, 1, \frac{4}{7})\}$ (equivalently $\{(1, 4, 5, 2), (0, -7, -7, -4)\}$). The null space has basis
$$\{(-7, -7, 7, 0), (2, -4, 0, 7)\}.$$

**b.** The reduced row echelon form is
$$\begin{bmatrix} 1 & 0 & 1 & 2 & 1 \\ 0 & 1 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so a basis for the row space is $\{(1, 0, 1, 2, 1), (0, 1, 1, 1, 2)\}$. The null space has basis
$$\{(-1, -1, 1, 0, 0), (-2, -1, 0, 1, 0), (-1, -2, 0, 0, 1)\}.$$
