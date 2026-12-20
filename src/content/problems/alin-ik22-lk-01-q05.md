---
id: "alin-ik22-lk-01-q05"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-01-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan contoh sistem persamaan linear dengan tiga persamaan terdiri atas dua *unknown* yang memiliki tak hingga banyak penyelesaian.

a. Tentukan penyelesaian umumnya dengan operasi baris elementer.

b. Berikan salah satu penyelesaian khusus.

c. Gunakan kalkulator untuk menyelesaikan SPL tersebut. Jelaskan.

## Hint

Make all three equations describe the same line, then read off one free variable from the reduced row echelon form.

## Solution

One example is

$$\begin{aligned} x + y &= 3 \\ 2x + 2y &= 6 \\ -x - y &= -3 \end{aligned}$$

a. Start from the augmented matrix and use elementary row operations:

$$\left[\begin{array}{cc|c} 1 & 1 & 3 \\ 2 & 2 & 6 \\ -1 & -1 & -3 \end{array}\right]$$

$R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 + R_1$:

$$\left[\begin{array}{cc|c} 1 & 1 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right]$$

The matrix is already in reduced row echelon form. The only equation is $x + y = 3$, so $y$ is free. With $y = t$,

$$(x, y) = (3 - t, t), \qquad t \in \mathbb{R},$$

which is the general solution.

b. Take $t = 0$: one particular solution is $(x, y) = (3, 0)$. Check: $3 + 0 = 3$, $2(3) + 2(0) = 6$, and $-3 - 0 = -3$, so all three equations hold. Another choice, $t = 1$, gives $(2, 1)$.

c. Entering the augmented matrix in a calculator with a reduced row echelon form function returns the same matrix, with one pivot and one column without a pivot. The calculator therefore reports a parametric answer such as $x = 3 - y$ with $y$ free, not a single pair of numbers. If the calculator's solver is set to return one solution, it returns some point on the line, for example $(3, 0)$, and misses the other infinitely many solutions. The zero rows explain why: they impose no condition, so the solution set is the whole line $x + y = 3$.
