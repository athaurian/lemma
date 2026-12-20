---
id: "alin-ik22-lk-05-q11"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 11
question_label: "11"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan persamaan kurva parabola yang paling cocok menyajikan hubungan data-data berikut ini $(2, 0)$, $(3, -10)$, $(5, -48)$, dan $(6, -76)$.

## Hint

Write the parabola as $y = a + bx + cx^2$. The four data points give four equations in three unknowns, so solve the normal equations $A^T A \hat{c} = A^T y$ instead of the inconsistent system itself.

## Solution

Fit $y = a + bx + cx^2$ to the four points by least squares. The design matrix and the data vector are
$$A = \begin{bmatrix} 1 & 2 & 4 \\ 1 & 3 & 9 \\ 1 & 5 & 25 \\ 1 & 6 & 36 \end{bmatrix}, \qquad y = \begin{bmatrix} 0 \\ -10 \\ -48 \\ -76 \end{bmatrix}.$$
The normal equations are $A^T A \begin{bmatrix} a \\ b \\ c \end{bmatrix} = A^T y$, that is
$$\begin{bmatrix} 4 & 16 & 74 \\ 16 & 74 & 376 \\ 74 & 376 & 2018 \end{bmatrix}\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} -134 \\ -726 \\ -4026 \end{bmatrix}.$$
Since $\det(A^T A) \neq 0$, the solution is unique. Solving gives
$$a = 2, \qquad b = 5, \qquad c = -3,$$
so the parabola is
$$y = 2 + 5x - 3x^2.$$
At the four data points it takes exactly the values $0$, $-10$, $-48$, and $-76$, so the residual is zero. The least squares fit is therefore also an exact fit, and no other parabola can be closer.