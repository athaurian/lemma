---
id: "alin-notes-1-a-sistem-persamaan-linear-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 22
question_label: "Latihan SPL over-determined"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 89)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed reduction of item 3 drops the row [0, -3, 0], which is not a zero row. The correct solution of item 3 is (0, 0, 1)."
---

## Problem

Latihan SPL over-determined

1.

$$\begin{bmatrix} 1 & 1 & 15 \\ 0 & 1 & 5 \\ 2 & 2 & 30 \end{bmatrix}$$

2.

$$\begin{pmatrix} 1 & 2 & 4 \\ 20 & 40 & 80 \\ 2 & 4 & 8 \\ 22 & 44 & 88 \end{pmatrix}$$

3.

$$\begin{bmatrix} 1 & 2 & 1 \\ 1 & 2 & 2 \\ 2 & 1 & 2 \end{bmatrix}$$

## Hint

Each matrix is an augmented matrix of an over-determined system (more equations than unknowns). Reduce it and compare the number of pivots with the number of unknowns.

## Solution

**1.** $R_3 \leftarrow R_3 - 2R_1$ gives a zero row, and $R_1 \leftarrow R_1 - R_2$ gives

$$\begin{bmatrix} 1 & 0 & 10 \\ 0 & 1 & 5 \\ 0 & 0 & 0 \end{bmatrix}.$$

The solution is unique: $x = 10$, $y = 5$.

**2.** Each of the four rows is a scalar times the first row, so all reductions give zero rows:

$$\begin{pmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$

The matrix has one pivot and two unknowns, so one parameter is free: $a = 4 - 2b$ with $b$ free (write $a = 4 - 2s$, $b = s$).

**3.** $R_2 \leftarrow R_2 - R_1$ gives $[0, 0, 1 \mid 1]$ and $R_3 \leftarrow R_3 - 2R_1$ gives $[0, -3, 0 \mid 0]$. The system is

$$\begin{aligned} x_1 + 2x_2 + x_3 &= 1 \\ x_3 &= 1 \\ -3x_2 &= 0 \end{aligned}$$

so $x_2 = 0$, $x_3 = 1$, $x_1 = 0$. The solution is unique: $(0, 0, 1)$.
