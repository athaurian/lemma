---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, suppose that the augmented matrix for a linear system has been reduced by row operations to the given row echelon form. Identify the pivot rows and columns and solve the system.

a. $\begin{bmatrix} 1 & 0 & 0 & -3 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 7 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 0 & -7 & 8 \\ 0 & 1 & 0 & 3 & 2 \\ 0 & 0 & 1 & 1 & -5 \end{bmatrix}$

c. $\begin{bmatrix} 1 & -6 & 0 & 0 & 3 & -2 \\ 0 & 0 & 1 & 0 & 4 & 7 \\ 0 & 0 & 0 & 1 & 5 & 8 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

d. $\begin{bmatrix} 1 & -3 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

A row like $[0\ 0\ \cdots\ 0\ |\ c]$ with $c \neq 0$ makes the system inconsistent. Otherwise, solve for the leading variables from the bottom up and use parameters for the free ones.

## Solution

a. Pivot rows 1, 2, 3 and pivot columns 1, 2, 3. The system is already solved: $x_1 = -3$, $x_2 = 0$, $x_3 = 7$.

b. Pivot rows 1, 2, 3 and pivot columns 1, 2, 3. The variable $x_4$ is free: $x_3 = -5 - x_4$, $x_2 = 2 - 3x_4$, $x_1 = 8 + 7x_4$. General solution: $x_1 = 8 + 7t$, $x_2 = 2 - 3t$, $x_3 = -5 - t$, $x_4 = t$.

c. Pivot rows 1, 2, 3 and pivot columns 1, 3, 4. The variables $x_2$ and $x_5$ are free: $x_4 = 8 - 5x_5$, $x_3 = 7 - 4x_5$, $x_1 = -2 + 6x_2 - 3x_5$. General solution: $x_1 = -2 + 6s - 3t$, $x_2 = s$, $x_3 = 7 - 4t$, $x_4 = 8 - 5t$, $x_5 = t$.

d. Pivot rows 1, 2, 3 and pivot columns 1, 3, 4. The bottom row reads $0x_1 + 0x_2 + 0x_3 = 1$, which is impossible, so the system is inconsistent and has no solution.
