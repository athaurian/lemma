---
id: "alin-notes-1-a-sistem-persamaan-linear-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 13
question_label: "Selesaikan SPL berikut dengan metode Eliminasi & substitusi balik"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 47)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan SPL berikut dengan metode Eliminasi & substitusi balik

$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

Amati operasi apa saja yang diterapkan untuk memperoleh solusi.

## Hint

Use the first equation to remove $x_1$ from the third, then eliminate $x_2$ from the third using the second equation, and finally substitute back upward.

## Solution

Write the augmented matrix and eliminate downward.

$$\left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 - 4R_1} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 0 & -6 & -3 & -20 \end{array}\right)$$

$$\xrightarrow{R_3 \leftarrow R_3 - 6R_2} \left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 0 & 0 & -9 & -26 \end{array}\right)$$

The operations used are adding a multiple of one equation to another, which does not change the solution set.

Back substitution:

- From the third row, $-9x_3 = -26$, so $x_3 = \tfrac{26}{9}$.
- From the second row, $-x_2 + x_3 = 1$, so $x_2 = x_3 - 1 = \tfrac{26}{9} - 1 = \tfrac{17}{9}$.
- From the first row, $x_1 = 6 - 2x_2 - x_3 = 6 - \tfrac{34}{9} - \tfrac{26}{9} = \tfrac{54 - 60}{9} = -\tfrac{2}{3}$.

The solution is $\left(-\tfrac{2}{3}, \tfrac{17}{9}, \tfrac{26}{9}\right)$. Check the third equation: $4\left(-\tfrac{2}{3}\right) + 2\left(\tfrac{17}{9}\right) + \tfrac{26}{9} = -\tfrac{24}{9} + \tfrac{34}{9} + \tfrac{26}{9} = \tfrac{36}{9} = 4$.
