---
id: "alin-slides-03-1-spl-8-feb-2023-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 14
question_label: "Latihan: metode Gauss-Jordan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 68)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Latihan: Selesaikanlah dengan Metode Eliminasi Gauss-Jordan.
$$\begin{aligned} 2x_2 + 5x_3 &= 9 \\ x_1 + 2x_2 + x_3 &= 5 \\ 3x_1 + 6x_2 + 9x_3 &= 18 \end{aligned}$$

## Hint

Write the augmented matrix, using $0$ for the missing $x_1$ in the first equation, then reduce it to reduced row echelon form.

## Solution

The augmented matrix is
$$\left[\begin{array}{ccc|c} 0 & 2 & 5 & 9 \\ 1 & 2 & 1 & 5 \\ 3 & 6 & 9 & 18 \end{array}\right].$$

Swap $R_1$ and $R_2$:
$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 2 & 5 & 9 \\ 3 & 6 & 9 & 18 \end{array}\right].$$

$R_3 \leftarrow R_3 - 3R_1$:
$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 2 & 5 & 9 \\ 0 & 0 & 6 & 3 \end{array}\right].$$

$R_2 \leftarrow \frac{1}{2}R_2$ and $R_3 \leftarrow \frac{1}{6}R_3$:
$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & \frac{5}{2} & \frac{9}{2} \\ 0 & 0 & 1 & \frac{1}{2} \end{array}\right].$$

$R_2 \leftarrow R_2 - \frac{5}{2}R_3$:
$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 0 & \frac{13}{4} \\ 0 & 0 & 1 & \frac{1}{2} \end{array}\right].$$

$R_1 \leftarrow R_1 - R_3$:
$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & \frac{9}{2} \\ 0 & 1 & 0 & \frac{13}{4} \\ 0 & 0 & 1 & \frac{1}{2} \end{array}\right].$$

$R_1 \leftarrow R_1 - 2R_2$:
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & -2 \\ 0 & 1 & 0 & \frac{13}{4} \\ 0 & 0 & 1 & \frac{1}{2} \end{array}\right].$$

The solution is $x_1 = -2$, $x_2 = \frac{13}{4}$, $x_3 = \frac{1}{2}$. Check in the first equation: $2 \cdot \frac{13}{4} + 5 \cdot \frac{1}{2} = \frac{13}{2} + \frac{5}{2} = 9$, true.
