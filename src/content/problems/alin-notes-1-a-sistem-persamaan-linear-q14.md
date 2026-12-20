---
id: "alin-notes-1-a-sistem-persamaan-linear-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 14
question_label: "Metode Eliminasi Gauss-Jordan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

Metode Eliminasi Gauss-Jordan

$$\left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right)$$

## Hint

Reduce the augmented matrix to reduced row echelon form: create leading 1s, clear every entry above and below them, and read the solution from the last column.

## Solution

$$\left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 - 4R_1} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 0 & -6 & -3 & -20 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow -R_2} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & -6 & -3 & -20 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 + 6R_2} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & 0 & -9 & -26 \end{array}\right)$$

$$\xrightarrow{R_3 \leftarrow -\tfrac{1}{9}R_3} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & 0 & 1 & \tfrac{26}{9} \end{array}\right) \xrightarrow{R_2 \leftarrow R_2 + R_3} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & 1 & 0 & \tfrac{17}{9} \\ 0 & 0 & 1 & \tfrac{26}{9} \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 - 2R_2} \left(\begin{array}{ccc|c} 1 & 0 & 1 & \tfrac{20}{9} \\ 0 & 1 & 0 & \tfrac{17}{9} \\ 0 & 0 & 1 & \tfrac{26}{9} \end{array}\right) \xrightarrow{R_1 \leftarrow R_1 - R_3} \left(\begin{array}{ccc|c} 1 & 0 & 0 & -\tfrac{2}{3} \\ 0 & 1 & 0 & \tfrac{17}{9} \\ 0 & 0 & 1 & \tfrac{26}{9} \end{array}\right)$$

The matrix is in reduced row echelon form, so the solution is $x_1 = -\tfrac{2}{3}$, $x_2 = \tfrac{17}{9}$, $x_3 = \tfrac{26}{9}$.
