---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q31.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, suppose that the augmented matrix for a linear system has been reduced by row operations to the given row echelon form. Identify the pivot rows and columns and solve the system.

a. $\begin{bmatrix} 1 & -3 & 4 & 7 \\ 0 & 1 & 2 & 2 \\ 0 & 0 & 1 & 5 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 8 & -5 & 6 \\ 0 & 1 & 4 & -9 & 3 \\ 0 & 0 & 1 & 1 & 2 \end{bmatrix}$

c. $\begin{bmatrix} 1 & 7 & -2 & 0 & -8 & -3 \\ 0 & 0 & 1 & 1 & 6 & 5 \\ 0 & 0 & 0 & 1 & 3 & 9 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

d. $\begin{bmatrix} 1 & -3 & 7 & 1 \\ 0 & 1 & 4 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

The pivot columns are the columns containing the leading 1's. Solve from the bottom row upward for the leading variables, and assign parameters to the remaining (free) variables.

## Solution

a. Pivot rows 1, 2, 3 and pivot columns 1, 2, 3. From the bottom up: $x_3 = 5$, $x_2 + 2x_3 = 2$ gives $x_2 = -8$, and $x_1 - 3x_2 + 4x_3 = 7$ gives $x_1 = 7 + 3(-8) - 4(5) = -37$. Unique solution: $x_1 = -37$, $x_2 = -8$, $x_3 = 5$.

b. Pivot rows 1, 2, 3 and pivot columns 1, 2, 3. The fourth variable $x_4$ is free. From the bottom up: $x_3 = 2 - x_4$, $x_2 = 3 - 4x_3 + 9x_4 = -5 + 13x_4$, and $x_1 = 6 - 8x_3 + 5x_4 = -10 + 13x_4$. General solution: $x_1 = -10 + 13t$, $x_2 = -5 + 13t$, $x_3 = 2 - t$, $x_4 = t$.

c. Pivot rows 1, 2, 3 and pivot columns 1, 3, 4. The variables $x_2$ and $x_5$ are free. From the bottom up: $x_4 = 9 - 3x_5$, $x_3 = 5 - x_4 - 6x_5 = -4 - 3x_5$, and $x_1 = -3 - 7x_2 + 2x_3 + 8x_5 = -11 - 7x_2 + 2x_5$. General solution: $x_1 = -11 - 7s + 2t$, $x_2 = s$, $x_3 = -4 - 3t$, $x_4 = 9 - 3t$, $x_5 = t$.

d. Pivot rows 1, 2, 3 and pivot columns 1, 2, 4 (the last one is in the augmented column). The bottom row reads $0x_1 + 0x_2 + 0x_3 = 1$, which is impossible, so the system is inconsistent and has no solution.
