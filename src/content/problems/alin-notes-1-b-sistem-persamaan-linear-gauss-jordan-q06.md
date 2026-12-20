---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 6
question_label: "Eliminasi Gauss Jordan"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 34)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 35)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah solusi dari spl

$$
\begin{aligned}
a + b + c &= 4 \\
4a + b + 2c &= 4 \\
10a + 10b + 10c &= 40 \\
2b &= 4
\end{aligned}
$$

## Hint

Write the augmented matrix and reduce it to reduced row echelon form with elementary row operations.

## Solution

The augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{array}\right]$$

$R_2 \leftarrow R_2 - 4R_1$ and $R_3 \leftarrow R_3 - 10R_1$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 4 \end{array}\right]$$

$R_3 \leftrightarrow R_4$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 2 & 0 & 4 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

$R_3 \leftarrow 3R_3 + 2R_2$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & -4 & -12 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

$R_3 \leftarrow -\tfrac{1}{4}R_3$, then $R_1 \leftarrow R_1 + \tfrac{1}{3}R_2$:

$$\left[\begin{array}{ccc|c} 1 & 0 & \tfrac{1}{3} & 0 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

$R_1 \leftarrow R_1 - \tfrac{1}{3}R_3$ and $R_2 \leftarrow R_2 + 2R_3$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & -1 \\ 0 & -3 & 0 & -6 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

$R_2 \leftarrow -\tfrac{1}{3}R_2$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

The matrix is now in EBT, so the solution is $a = -1$, $b = 2$, $c = 3$.