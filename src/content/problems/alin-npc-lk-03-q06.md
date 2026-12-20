---
id: "alin-npc-lk-03-q06"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 6
question_label: "B6"
points: 11
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Perusahaan Burhanquest yang berdomisili di negara Arung mengumpulkan data berikut ini yang terdiri dari banyaknya staf marketing yang bekerja dan total penjualan tahunan yang diperoleh.

| Banyaknya staf marketing | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- |
| Penjualan tahunan (dalam miliar) | 3 | 4 | 5.5 | 6 | 7.5 | 8 |

Gunakan metode kuadrat terkecil (LSS) untuk mengestimasi penjualan tahunan dengan memodelkannya sebagai kurva parabola ($y = a_0 + a_1x + a_2x^2$). Hitung error dari persamaan kuadrat terkecil tersebut menggunakan sum of square error. Tunjukkan langkah perhitungannya!

Catatan: Gunakan presisi empat digit angka di belakang koma dalam setiap operasi perhitungan!

## Hint

Write the model as $X\beta = y$ with one column of ones, one column of $x$, and one column of $x^2$. The least-squares coefficients solve the normal equations $X^T X \beta = X^T y$.

## Solution

The six data points are $(5, 3)$, $(6, 4)$, $(7, 5.5)$, $(8, 6)$, $(9, 7.5)$, $(10, 8)$. With the model $y = a_0 + a_1x + a_2x^2$ the design matrix and coefficient vector are

$$X = \begin{bmatrix} 1 & 5 & 25 \\ 1 & 6 & 36 \\ 1 & 7 & 49 \\ 1 & 8 & 64 \\ 1 & 9 & 81 \\ 1 & 10 & 100 \end{bmatrix}, \qquad \beta = \begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix}, \qquad y = \begin{bmatrix} 3 \\ 4 \\ 5.5 \\ 6 \\ 7.5 \\ 8 \end{bmatrix}.$$

The required sums are

$$\sum x_i = 45, \quad \sum x_i^2 = 355, \quad \sum x_i^3 = 2925, \quad \sum x_i^4 = 24979,$$

$$\sum y_i = 34, \quad \sum x_iy_i = 273, \quad \sum x_i^2y_i = 2280.$$

The normal equations $X^T X \beta = X^T y$ are

$$\begin{bmatrix} 6 & 45 & 355 \\ 45 & 355 & 2925 \\ 355 & 2925 & 24979 \end{bmatrix} \begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} 34 \\ 273 \\ 2280 \end{bmatrix}.$$

The coefficient matrix is invertible, so the solution is unique. Solving the system gives

$$a_0 = -\frac{31}{7} \approx -4.4286, \qquad a_1 = \frac{951}{560} \approx 1.6982, \qquad a_2 = -\frac{5}{112} \approx -0.0446,$$

so the parabola is $\hat{y} = -4.4286 + 1.6982x - 0.0446x^2$.

For the error, compute each residual $r_i = y_i - \hat{y}_i$:

| $x_i$ | $y_i$ | $\hat{y}_i$ | $r_i$ | $r_i^2$ |
| --- | --- | --- | --- | --- |
| 5 | 3 | 2.9464 | 0.0536 | 0.0029 |
| 6 | 4 | 4.1536 | -0.1536 | 0.0236 |
| 7 | 5.5 | 5.2714 | 0.2286 | 0.0522 |
| 8 | 6 | 6.3000 | -0.3000 | 0.0900 |
| 9 | 7.5 | 7.2393 | 0.2607 | 0.0680 |
| 10 | 8 | 8.0893 | -0.0893 | 0.0080 |

Summing the squared residuals,

$$\mathrm{SSE} = \sum_{i=1}^{6} r_i^2 = \frac{137}{560} \approx 0.2446.$$

