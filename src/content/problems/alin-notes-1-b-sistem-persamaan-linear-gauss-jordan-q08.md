---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 8
question_label: "Latihan 3"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan penyelesaian spl berikut ini dengan eliminasi Gauss-Jordan

$$
\begin{aligned}
x - 2y &= 4 \\
2x - 4y &= 5
\end{aligned}
$$

## Hint

Reduce the augmented matrix. Watch what happens to the second row: the coefficient part becomes zero while the constant does not.

## Solution

$$\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 2 & -4 & 5 \end{array}\right]$$

$R_2 \leftarrow R_2 - 2R_1$:

$$\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 0 & -3 \end{array}\right]$$

$R_2 \leftarrow -\tfrac{1}{3}R_2$:

$$\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 0 & 1 \end{array}\right]$$

The second row reads $0x - 0y = 1$, which is impossible, so the spl is tidak konsisten and has no solution.