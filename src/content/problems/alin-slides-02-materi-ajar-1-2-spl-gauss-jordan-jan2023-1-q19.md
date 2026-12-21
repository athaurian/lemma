---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 19
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 55)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 5. Selesaikan spl berikut.

1. $\begin{bmatrix} 1 & 3 & 0 & 4 & 8 \\ 0 & 0 & 2 & 2 & 0 \end{bmatrix}$

2. $\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 & 0 \\ 0 & 2 & 1 & 1 & 8 \end{bmatrix}$

3. $\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 2 & 4 & 0 & 0 & 0 \\ 0 & 2 & 1 & 1 & 0 \end{bmatrix}$

## Hint

Each matrix is already partly reduced, so work row by row. Identify the leading 1s, name the free columns, and solve each row for its leading unknown. If a row becomes $[0\ \cdots\ 0\ |\ c]$ with $c \neq 0$, stop: the system is inconsistent.

## Solution

1. The rows are $x_1 + 3x_2 + 4x_4 = 8$ and $2x_3 + 2x_4 = 0$. With $x_2 = s$ and $x_4 = t$:
$$x_1 = 8 - 3s - 4t, \qquad x_2 = s, \qquad x_3 = -t, \qquad x_4 = t.$$
There are infinitely many solutions.

2. With $R_2 \leftarrow R_2 - R_1$ and $R_3 \leftarrow R_3 + 2R_2$ the matrix becomes
$$\begin{bmatrix} 1 & 2 & 0 & 0 & 1 \\ 0 & -1 & 1 & 0 & -1 \\ 0 & 0 & 3 & 1 & 6 \end{bmatrix}.$$
With $x_3 = t$: from the second row $x_2 = t + 1$, from the third row $x_4 = 6 - 3t$, and from the first row $x_1 = 1 - 2x_2 = -1 - 2t$. So
$$(x_1, x_2, x_3, x_4) = (-1 - 2t,\ 1 + t,\ t,\ 6 - 3t).$$
There are infinitely many solutions.

3. With $R_2 \leftarrow R_2 - 2R_1$ the second row becomes $[0\ 0\ 0\ 0\ |\ -2]$, that is $0 = -2$. The system is inconsistent and has no solution.
