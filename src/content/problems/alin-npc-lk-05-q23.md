---
id: "alin-npc-lk-05-q23"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 6
question_label: "B6"
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan persamaan kurva parabola ($y = ax^{2} + bx + c$) yang paling cocok menyajikan hubungan data-data berikut ini $(1, 4), (2, 3), (4, -5)$, dan $(5, -12)$. Hitung error dari persamaan kuadrat terkecil tersebut menggunakan sum of squared error. Tunjukkan langkah perhitungannya.

## Hint

Set up the overdetermined system $A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = y$, with one row $[x_{i}^{2}, x_{i}, 1]$ per data point, then solve the normal equations $A^{T}A\hat{x} = A^{T}y$.

## Solution

Each data point $(x_{i}, y_{i})$ gives the equation $a x_{i}^{2} + b x_{i} + c = y_{i}$, so the system is $A\boldsymbol{x} = \boldsymbol{y}$ with
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 4 & 2 & 1 \\ 16 & 4 & 1 \\ 25 & 5 & 1 \end{bmatrix}, \qquad \boldsymbol{x} = \begin{bmatrix} a \\ b \\ c \end{bmatrix}, \qquad \boldsymbol{y} = \begin{bmatrix} 4 \\ 3 \\ -5 \\ -12 \end{bmatrix}.$$

The normal equations are $A^{T}A\boldsymbol{x} = A^{T}\boldsymbol{y}$:
$$A^{T}A = \begin{bmatrix} 898 & 198 & 46 \\ 198 & 46 & 12 \\ 46 & 12 & 4 \end{bmatrix}, \qquad A^{T}\boldsymbol{y} = \begin{bmatrix} -364 \\ -70 \\ -10 \end{bmatrix}.$$

Solving the system
$$\begin{aligned} 898a + 198b + 46c &= -364 \\ 198a + 46b + 12c &= -70 \\ 46a + 12b + 4c &= -10 \end{aligned}$$
gives
$$a = -1, \qquad b = 2, \qquad c = 3.$$
So the least squares parabola is
$$y = -x^{2} + 2x + 3.$$

**Error.** The fitted values are
$$\hat{y} = (4,\, 3,\, -5,\, -12),$$
which equal the data values exactly. Therefore
$$SSE = \sum_{i=1}^{4} (y_{i} - \hat{y}_{i})^{2} = 0^{2} + 0^{2} + 0^{2} + 0^{2} = 0.$$
The four points already lie exactly on a parabola, so the least squares fit interpolates them with zero error.
