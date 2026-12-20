---
id: "alin-notes-1-a-sistem-persamaan-linear-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 16
question_label: "Spl: tepat satu penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 70)"
rubric_files: []
has_diagram: false
---

## Problem

Spl: tepat satu penyelesaian

Diberikan spl:

$$\begin{aligned} x_1 + x_2 + 8x_3 &= 3 \\ x_1 + x_2 &= -5 \\ 2x_1 + 2x_3 &= -8 \\ 3x_1 + x_2 + 2x_3 &= -13 \end{aligned}$$

## Hint

Four equations in three unknowns: eliminate downward, then read the pivots. If every unknown is a leading variable, the solution is unique.

## Solution

The augmented matrix is

$$\left(\begin{array}{ccc|c} 1 & 1 & 8 & 3 \\ 1 & 1 & 0 & -5 \\ 2 & 0 & 2 & -8 \\ 3 & 1 & 2 & -13 \end{array}\right).$$

Eliminate the first column with $R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$, $R_4 \leftarrow R_4 - 3R_1$:

$$\left(\begin{array}{ccc|c} 1 & 1 & 8 & 3 \\ 0 & 0 & -8 & -8 \\ 0 & -2 & -14 & -14 \\ 0 & -2 & -22 & -22 \end{array}\right).$$

The second row gives $-8x_3 = -8$, so $x_3 = 1$. The third row gives $-2x_2 - 14 = -14$, so $x_2 = 0$. The fourth row becomes $-2(0) - 22 = -22$, which is consistent. The first row gives $x_1 + 0 + 8 = 3$, so $x_1 = -5$.

Continuing to reduced row echelon form gives

$$\left(\begin{array}{ccc|c} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right),$$

so the unique solution is $(x_1, x_2, x_3) = (-5, 0, 1)$.
