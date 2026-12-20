---
id: "alin-ik22-lk-01-q03"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-01-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan contoh sistem persamaan linear yang memiliki tepat satu solusi dan terdiri atas tiga persamaan terdiri atas tiga *unknown*.

a. Selesaikan dengan menerapkan metode Eliminasi Gauss-Jordan.

b. Selesaikan sistem persamaan linear di atas dengan menggunakan software yang dapat Anda gunakan.

## Hint

Choose a coefficient matrix with nonzero determinant, then solve by reducing its augmented matrix to reduced row echelon form.

## Solution

One example is

$$\begin{aligned} x_1 + x_2 + x_3 &= 6 \\ x_1 - x_2 + 2x_3 &= 5 \\ 2x_1 + x_2 - x_3 &= 1 \end{aligned}$$

whose coefficient matrix has determinant $7 \neq 0$, so it has exactly one solution.

a. Gauss-Jordan elimination on the augmented matrix:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 1 & -1 & 2 & 5 \\ 2 & 1 & -1 & 1 \end{array}\right]$$

$R_2 \leftarrow R_2 - R_1$ and $R_3 \leftarrow R_3 - 2R_1$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -2 & 1 & -1 \\ 0 & -1 & -3 & -11 \end{array}\right]$$

$R_2 \leftarrow -\tfrac{1}{2}R_2$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -\tfrac{1}{2} & \tfrac{1}{2} \\ 0 & -1 & -3 & -11 \end{array}\right]$$

$R_3 \leftarrow R_3 + R_2$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -\tfrac{1}{2} & \tfrac{1}{2} \\ 0 & 0 & -\tfrac{7}{2} & -\tfrac{21}{2} \end{array}\right]$$

$R_3 \leftarrow -\tfrac{2}{7}R_3$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -\tfrac{1}{2} & \tfrac{1}{2} \\ 0 & 0 & 1 & 3 \end{array}\right]$$

$R_2 \leftarrow R_2 + \tfrac{1}{2}R_3$ and $R_1 \leftarrow R_1 - R_3$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

$R_1 \leftarrow R_1 - R_2$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

Hence $(x_1, x_2, x_3) = (1, 2, 3)$.

b. Entering the same augmented matrix in software such as SymPy, MATLAB, or a graphing calculator with a reduced row echelon form command returns the identity on the left and the column $(1, 2, 3)$ on the right, the same answer as part a. For example, SymPy's linsolve returns the set $\{(1, 2, 3)\}$.
