---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 123
question_label: "4.8 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether $\mathbf{b}$ is in the column space of $A$, and if so, express $\mathbf{b}$ as a linear combination of the column vectors of $A$.

a. $A = \begin{bmatrix} 1 & -1 & 1 \\ -1 & 1 & -1 \\ -1 & -1 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 2 & 1 \\ 1 & 2 & 1 & 3 \\ 0 & 1 & 2 & 2 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 4 \\ 3 \\ 5 \\ 7 \end{bmatrix}$

## Hint

$\mathbf{b}$ is in the column space exactly when $A\mathbf{x} = \mathbf{b}$ is consistent.

## Solution

**a.** The second equation is the negative of the first, so $x_1 - x_2 + x_3 = 2$ and $-x_1 + x_2 - x_3 = 0$ cannot both hold. The system is inconsistent, so $\mathbf{b}$ is **not** in the column space of $A$.

**b.** Solving $A\mathbf{x} = \mathbf{b}$ gives $x_1 = -26$, $x_2 = 13$, $x_3 = -7$, $x_4 = 4$, so
$$\mathbf{b} = -26\begin{bmatrix} 1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + 13\begin{bmatrix} 2 \\ 1 \\ 2 \\ 1 \end{bmatrix} - 7\begin{bmatrix} 0 \\ 2 \\ 1 \\ 2 \end{bmatrix} + 4\begin{bmatrix} 1 \\ 1 \\ 3 \\ 2 \end{bmatrix}.$$
