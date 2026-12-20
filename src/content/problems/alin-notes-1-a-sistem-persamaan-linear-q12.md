---
id: "alin-notes-1-a-sistem-persamaan-linear-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 12
question_label: "Membaca SPL: latihan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 45)"
rubric_files: []
has_diagram: false
---

## Problem

Membaca SPL: latihan

(a)

$$\left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right)$$

(b)

$$\left(\begin{array}{ccc|c} 1 & 0 & 0 & 6 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 4 \end{array}\right)$$

(c)

$$\left(\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right)$$

## Hint

Read each row as one equation, with the columns giving the coefficients of $x_1, x_2, x_3$ and the last column the right-hand side.

## Solution

**(a)** The matrix reads

$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

Solving it gives $x_1 = -\tfrac{2}{3}$, $x_2 = \tfrac{17}{9}$, $x_3 = \tfrac{26}{9}$.

**(b)** The matrix reads $x_1 = 6$, $x_2 = 0$, $x_3 = 4$. The solution is immediate: $(6, 0, 4)$.

**(c)** The matrix reads $x_1 = 2$, $x_3 = 0$, and $0 = 1$ in the last row. The last row is a contradiction, so this system is inconsistent and has no solution.
