---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 3
question_label: "Spl yang mudah dilihat solusinya"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Perhatikan ketiga spl dalam bentuk matriks diperbesar berikut:

1.
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

2.
$$\left[\begin{array}{cc|c} 1 & 0 & 5 \\ 0 & 1 & 7 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right]$$

3.
$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right]$$

Bagaimana penyelesaian SPL 1, 2 dan 3? Bagaimana karakteristik bentuk matriks-matriks diperbesar di samping?

## Hint

The coefficient part is already in reduced row echelon form, so every row can be read directly as an equation.

## Solution

SPL 1 has three unknowns, and the augmented matrix already states $x_1 = 8$, $x_2 = 3$, $x_3 = 2$. It has exactly one solution.

SPL 2 has two unknowns $x_1, x_2$ and four rows: $x_1 = 5$ and $x_2 = 7$, while the two zero rows say $0 = 0$, which adds nothing. It has exactly one solution.

SPL 3 has four unknowns. The pivot columns are 1, 2 and 3, so $x_1, x_2, x_3$ are the basic parameters and $x_4$ is free. Reading the rows:

$$x_1 + 8x_4 = 2, \quad x_2 + 3x_4 = 0, \quad x_3 + 2x_4 = 4.$$

With $x_4 = t$: $x_1 = 2 - 8t$, $x_2 = -3t$, $x_3 = 4 - 2t$, $x_4 = t$. It has infinitely many solutions.

Karakteristik of all three matrices: the first nonzero entry of every nonzero row is 1 (satu utama), each leading 1 lies to the right of the leading 1 of the row above it, zero rows are at the bottom, and in every pivot column the leading 1 is the only nonzero entry. All three augmented matrices are already in reduced row echelon form (EBT), so the solutions can be read off directly.