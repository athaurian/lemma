---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 12
question_label: "Latihan 6"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan SPL berikut

$$\left[\begin{array}{cc|c} 1 & 2 & 10 \\ 2 & 1 & 5 \\ 3 & 3 & 15 \end{array}\right]$$

$$\left[\begin{array}{cc|c} 1 & 3 & 4 \\ 2 & 6 & 8 \\ 3 & 9 & 12 \\ 10 & 30 & 40 \end{array}\right]$$

$$\left[\begin{array}{cc|c} 1 & 2 & 4 \\ 2 & 1 & 6 \\ 2 & 4 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{array}\right]$$

Banyaknya unknown ≤ banyaknya persamaan.

Kemungkinan: memiliki tepat 1 solusi, memiliki tak hingga banyak solusi atau tidak konsisten.

## Hint

Every system here has two unknowns, so reduce each augmented matrix to EBT and compare the ranks.

## Solution

First matrix: $R_2 \leftarrow R_2 - 2R_1$ gives $[0\ -3\ |-15]$ and $R_3 \leftarrow R_3 - 3R_1$ gives the same row. Then $R_2 \leftarrow -\tfrac{1}{3}R_2$ gives $[0\ 1\ |\ 5]$, and $R_1 \leftarrow R_1 - 2R_2$ gives

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 0 & 1 & 5 \\ 0 & 0 & 0 \end{array}\right]$$

so $x = 0$, $y = 5$: memiliki tepat 1 solusi.

Second matrix: every row is a multiple of the first ($R_2 = 2R_1$, $R_3 = 3R_1$, $R_4 = 10R_1$), so the system is just

$$x + 3y = 4,$$

that is $x = 4 - 3y$ with $y$ free: memiliki tak hingga banyak solusi.

Third matrix: the fifth row gives $x = 0$, the first row then gives $2y = 4$, so $y = 2$. But the fourth row demands $x + y = 1$, which fails for $(0, 2)$, and the second row demands $2x + y = 6$, which also fails. The system is tidak konsisten.