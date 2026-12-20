---
id: "alin-notes-1-a-sistem-persamaan-linear-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 15
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 55)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 68)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 69)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The reduction printed on slides 55 and 69 misprints the second entry of the first row as 1 instead of 5, which propagates into the printed answer x1 = -4, x2 = 17/4. The correct solution is (-2, 13/4, 1/2)."
---

## Problem

Latihan

Selesaikanlah dengan Metode E-Gauss-Jordan

$$\begin{aligned} 2x_2 + 5x_3 &= 9 \\ x_1 + 2x_2 + x_3 &= 5 \\ 3x_1 + 6x_2 + 9x_3 &= 18 \end{aligned}$$

## Hint

Write the augmented matrix (the first column belongs to $x_1$, which is absent from the first equation) and reduce it to reduced row echelon form.

## Solution

The augmented matrix is

$$\left(\begin{array}{ccc|c} 0 & 2 & 5 & 9 \\ 1 & 2 & 1 & 5 \\ 3 & 6 & 9 & 18 \end{array}\right).$$

Exchange the first two rows, then eliminate:

$$\xrightarrow{R_1 \leftrightarrow R_2} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 2 & 5 & 9 \\ 3 & 6 & 9 & 18 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 - 3R_1} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 2 & 5 & 9 \\ 0 & 0 & 6 & 3 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow \tfrac{1}{2}R_2} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & \tfrac{5}{2} & \tfrac{9}{2} \\ 0 & 0 & 6 & 3 \end{array}\right) \xrightarrow{R_3 \leftarrow \tfrac{1}{6}R_3} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & \tfrac{5}{2} & \tfrac{9}{2} \\ 0 & 0 & 1 & \tfrac{1}{2} \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 - 2R_2} \left(\begin{array}{ccc|c} 1 & 0 & -4 & -4 \\ 0 & 1 & \tfrac{5}{2} & \tfrac{9}{2} \\ 0 & 0 & 1 & \tfrac{1}{2} \end{array}\right) \xrightarrow{R_2 \leftarrow R_2 - \tfrac{5}{2}R_3} \left(\begin{array}{ccc|c} 1 & 0 & -4 & -4 \\ 0 & 1 & 0 & \tfrac{13}{4} \\ 0 & 0 & 1 & \tfrac{1}{2} \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 + 4R_3} \left(\begin{array}{ccc|c} 1 & 0 & 0 & -2 \\ 0 & 1 & 0 & \tfrac{13}{4} \\ 0 & 0 & 1 & \tfrac{1}{2} \end{array}\right)$$

The solution is $x_1 = -2$, $x_2 = \tfrac{13}{4}$, $x_3 = \tfrac{1}{2}$.

Check in the first equation: $2\left(\tfrac{13}{4}\right) + 5\left(\tfrac{1}{2}\right) = \tfrac{13}{2} + \tfrac{5}{2} = 9$.
