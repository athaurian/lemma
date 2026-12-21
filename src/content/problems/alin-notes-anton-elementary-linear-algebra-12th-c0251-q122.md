---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 122
question_label: "4.8 Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q122.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 287 / book p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether $\mathbf{b}$ is in the column space of $A$, and if so, express $\mathbf{b}$ as a linear combination of the column vectors of $A$.

a. $A = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 3 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} -1 \\ 0 \\ 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & -1 & 1 \\ 9 & 3 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 5 \\ 1 \\ -1 \end{bmatrix}$

## Hint

$\mathbf{b}$ is in the column space exactly when $A\mathbf{x} = \mathbf{b}$ is consistent.

## Solution

**a.** Solving $A\mathbf{x} = \mathbf{b}$: from $x_1 + x_3 = 0$ we get $x_1 = -x_3$, and the first equation gives $x_2 + x_3 = -1$. Substituting into the third equation gives $2x_1 + x_2 + 3x_3 = -1$, but the right side is $2$. The system is inconsistent, so $\mathbf{b}$ is **not** in the column space of $A$.

**b.** Solving gives $x_2 = -3$, $x_1 = 1$, $x_3 = 1$, so
$$\mathbf{b} = \begin{bmatrix} 5 \\ 1 \\ -1 \end{bmatrix} = 1\begin{bmatrix} 1 \\ 9 \\ 1 \end{bmatrix} - 3\begin{bmatrix} -1 \\ 3 \\ 1 \end{bmatrix} + 1\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$
