---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 17
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide prints the matrices with the under-determined explanation and no explicit instruction. The solve request is the exercise's implied task."
---

## Problem

Latihan 5: under-determined.

Banyaknya unknown > banyaknya persamaan. Pasti terdapat parameter bebas, maka tidak mungkin mempunyai tepat satu solusi. Mempunyai tak hingga banyak solusi atau tidak konsisten.

Untuk setiap matriks diperbesar berikut, tentukan penyelesaiannya atau nyatakan spl tidak konsisten.

1. $\begin{bmatrix} 1 & 3 & 0 & 4 & 8 \\ 0 & 0 & 2 & 2 & 0 \end{bmatrix}$

2. $\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 & 0 \\ 0 & 2 & 1 & 1 & 8 \end{bmatrix}$

3. $\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 2 & 4 & 0 & 0 & 0 \\ 0 & 2 & 1 & 1 & 0 \end{bmatrix}$

## Hint

Each matrix is partly reduced already. Identify the leading 1s, name the free columns, and solve each row for its leading unknown. If a row becomes $[0\ \cdots\ 0\ |\ c]$ with $c \neq 0$, stop: the system is inconsistent.

## Solution

1. The rows are $x_1 + 3x_2 + 4x_4 = 8$ and $2x_3 + 2x_4 = 0$. With $x_2 = s$ and $x_4 = t$:
$$x_1 = 8 - 3s - 4t, \qquad x_2 = s, \qquad x_3 = -t, \qquad x_4 = t.$$
There are infinitely many solutions.

2. With $R_2 \leftarrow R_2 - R_1$ and $R_3 \leftarrow R_3 + 2R_2$ the matrix becomes
$$\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 0 & -1 & 1 & 0 & -1 \\ 0 & 0 & 3 & 1 & 6 \end{bmatrix}.$$
Continuing to ebt:
$$\begin{bmatrix} 1 & 0 & 0 & -\frac{2}{3} & -5 \\ 0 & 1 & 0 & \frac{1}{3} & 3 \\ 0 & 0 & 1 & \frac{1}{3} & 2 \end{bmatrix}.$$
With $x_4 = t$:
$$x_1 = -5 + \frac{2}{3}t, \qquad x_2 = 3 - \frac{1}{3}t, \qquad x_3 = 2 - \frac{1}{3}t, \qquad x_4 = t.$$
There are infinitely many solutions.

3. With $R_2 \leftarrow R_2 - 2R_1$ the second row becomes $[0\ 0\ 0\ 0\ |\ -2]$, that is $0 = -2$. The system is inconsistent and has no solution.
