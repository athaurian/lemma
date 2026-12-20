---
id: "alin-notes-1-a-sistem-persamaan-linear-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 9
question_label: "Selesaikan dengan Eliminasi-Subtitusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed system is over-determined and inconsistent: rank(A) = 4 but rank([A|b]) = 5."
---

## Problem

Selesaikan dengan Eliminasi-Subtitusi

$$\begin{aligned} a + b + c + 2d + 3c &= 6 \\ 2a + b + 2c - d + 111c &= 212 \\ 31a - b - 2c + 3d + 324c &= 1011 \\ 67a + 9b + 122d + 453c &= 60 \\ 8a + 11b + 89d + 113c &= 278 \end{aligned}$$

## Hint

Collect the $c$ terms first, then form the augmented matrix and eliminate column by column. Do not stop at the first ugly number.

## Solution

Collect like terms:

$$\begin{aligned} a + b + 4c + 2d &= 6 \\ 2a + b + 113c - d &= 212 \\ 31a - b + 322c + 3d &= 1011 \\ 67a + 9b + 453c + 122d &= 60 \\ 8a + 11b + 113c + 89d &= 278 \end{aligned}$$

The augmented matrix is

$$\left(\begin{array}{rrrr|r} 1 & 1 & 4 & 2 & 6 \\ 2 & 1 & 113 & -1 & 212 \\ 31 & -1 & 322 & 3 & 1011 \\ 67 & 9 & 453 & 122 & 60 \\ 8 & 11 & 113 & 89 & 278 \end{array}\right).$$

Eliminate the first column with $R_2 \leftarrow R_2 - 2R_1$, $R_3 \leftarrow R_3 - 31R_1$, $R_4 \leftarrow R_4 - 67R_1$, and $R_5 \leftarrow R_5 - 8R_1$:

$$\left(\begin{array}{rrrr|r} 1 & 1 & 4 & 2 & 6 \\ 0 & -1 & 105 & -5 & 200 \\ 0 & -32 & 198 & -59 & 825 \\ 0 & -58 & 185 & -12 & -342 \\ 0 & 3 & 81 & 73 & 230 \end{array}\right).$$

Multiply the second row by $-1$, then clear the second column with $R_3 \leftarrow R_3 + 32R_2$, $R_4 \leftarrow R_4 + 58R_2$, and $R_5 \leftarrow R_5 - 3R_2$:

$$\left(\begin{array}{rrrr|r} 1 & 1 & 4 & 2 & 6 \\ 0 & 1 & -105 & 5 & -200 \\ 0 & 0 & -3162 & 101 & -5575 \\ 0 & 0 & -5905 & 278 & -11942 \\ 0 & 0 & 396 & 58 & 830 \end{array}\right).$$

Continuing the same elimination (multiplying the third row by $-1$ and clearing the rest of the third column) gives the row echelon form

$$\left(\begin{array}{rrrr|r} 1 & 1 & 4 & 2 & 6 \\ 0 & 1 & -105 & 5 & -200 \\ 0 & 0 & 3162 & -101 & 5575 \\ 0 & 0 & 0 & -282631 & 4840229 \\ 0 & 0 & 0 & 0 & 1199057732328 \end{array}\right).$$

The last row reads $0 = 1199057732328$, which is impossible. The system is inconsistent and has no solution.
