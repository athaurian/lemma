---
id: "alin-ik22-lk-01-q04"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-01-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan contoh sistem persamaan linear tidak konsisten. Tunjukkan bahwa sistem persamaan linear tersebut tidak mempunyai penyelesaian, menggunakan metode Eliminasi Gauss-Jordan. Jelaskan ciri bentuk eselon baris tereduksinya.

## Hint

An inconsistent system produces a row of the form $0 = b$ with $b \neq 0$ during elimination.

## Solution

One example is

$$\begin{aligned} x_1 + x_2 + x_3 &= 2 \\ 2x_1 + 2x_2 + 2x_3 &= 6 \\ x_1 - x_2 + x_3 &= 0 \end{aligned}$$

Start from its augmented matrix:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 2 & 2 & 2 & 6 \\ 1 & -1 & 1 & 0 \end{array}\right]$$

$R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - R_1$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 0 & 0 & 2 \\ 0 & -2 & 0 & -2 \end{array}\right]$$

Swap $R_2$ and $R_3$, then $R_2 \leftarrow -\tfrac{1}{2}R_2$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 2 \end{array}\right]$$

$R_3 \leftarrow \tfrac{1}{2}R_3$ and $R_1 \leftarrow R_1 - R_2$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

$R_1 \leftarrow R_1 - R_3$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

The last row represents $0x_1 + 0x_2 + 0x_3 = 1$, that is $0 = 1$, which is impossible. The system has no solution.

The characteristic of the reduced row echelon form is a row whose coefficient entries are all zero while its constant entry is nonzero, $\left[\begin{array}{ccc|c} 0 & 0 & 0 & b \end{array}\right]$ with $b \neq 0$. Equivalently, the augmented column contains a pivot, so $\operatorname{rank}(A) < \operatorname{rank}([A|b])$.
