---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 18
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 50)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 6.

Banyaknya unknown $\le$ banyaknya persamaan.

Kemungkinan: memiliki tepat 1 solusi, memiliki tak hingga banyak solusi atau tidak konsisten.

Selesaikan SPL berikut:
$$\begin{bmatrix} 1 & 2 & 10 \\ 2 & 1 & 5 \\ 3 & 3 & 15 \end{bmatrix}, \qquad \begin{bmatrix} 1 & 3 & 4 \\ 2 & 6 & 8 \\ 3 & 9 & 12 \\ 10 & 30 & 40 \end{bmatrix}, \qquad \begin{bmatrix} 1 & 2 & 4 \\ 2 & 1 & 6 \\ 2 & 4 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix}$$

## Hint

Reduce each augmented matrix. A row $[0\ \cdots\ 0\ |\ c]$ with $c \neq 0$ means inconsistent, a missing pivot column means a free parameter, and pivots in every coefficient column mean a unique solution.

## Solution

1. $\begin{bmatrix} 1 & 2 & 10 \\ 2 & 1 & 5 \\ 3 & 3 & 15 \end{bmatrix}$: with $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 3R_1$,
$$\begin{bmatrix} 1 & 2 & 10 \\ 0 & -3 & -15 \\ 0 & -3 & -15 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 5 \\ 0 & 0 & 0 \end{bmatrix},$$
so $x_1 = 0$, $x_2 = 5$. There is exactly one solution.

2. $\begin{bmatrix} 1 & 3 & 4 \\ 2 & 6 & 8 \\ 3 & 9 & 12 \\ 10 & 30 & 40 \end{bmatrix}$: every row is a multiple of the first, so the system is $x_1 + 3x_2 = 4$. With $x_2 = t$:
$$x_1 = 4 - 3t, \qquad x_2 = t.$$
There are infinitely many solutions.

3. $\begin{bmatrix} 1 & 2 & 4 \\ 2 & 1 & 6 \\ 2 & 4 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix}$: the last row gives $x_1 = 0$ and the fourth row gives $x_2 = 1$, but the first row would then read $2 = 4$. Reducing confirms it: $R_4 \leftarrow R_4 - R_5$ gives $[0\ 1\ 1]$, and then $R_1 \leftarrow R_1 - 2R_4 - R_5$ gives the row $[0\ 0\ 2]$, that is $0 = 2$. The system is inconsistent.
