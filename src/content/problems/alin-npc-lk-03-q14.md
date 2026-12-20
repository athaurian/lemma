---
id: "alin-npc-lk-03-q14"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 14
question_label: "D"
points: 20
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 5-7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The decorative stock photo (Gambar 1) on p. 5 is omitted. It carries no mathematical content."
  - "The Python notebook template is referenced by a link in the source and is not in the archive, so the solution supplies a complete standalone implementation."
---

## Problem

Topik 3: Ruang Hasil Kali Dalam

Prediksi Konsumsi Listrik Harian Ruang Lab Komputer Perusahaan Kak Alin

Sebuah laboratorium komputer Perusahaan Kak Alin ingin memodelkan hubungan antara total jam pemakaian komputer dan konsumsi listrik harian. Data dikumpulkan selama beberapa hari yang dipengaruhi oleh beberapa faktor, seperti suhu ruangan, jumlah perangkat aktif, dan faktor operasional lainnya.

Untuk keperluan analisis, pada soal ini, diusulkan menggunakan model eksponensial sebagai berikut:

$$y = ce^{ax}$$

dengan:

- $x$: total jam pemakaian komputer pada suatu hari
- $y$: konsumsi listrik harian (kWh)

Data pengamatan yang digunakan adalah sebagai berikut:

| Hari | Jam Pemakaian | Konsumsi Listrik |
| --- | --- | --- |
| 1 | 3 | 13.8 |
| 2 | 4 | 15.3 |
| 3 | 5 | 17.2 |
| 4 | 6 | 19.0 |
| 5 | 8 | 23.7 |
| 6 | 9 | 26.2 |

Catatan: Asumsikan semua data di atas digunakan untuk membangun model (tanpa melakukan train test-split maupun cross validation) yang merupakan langkah penting dalam metodologi pembuatan model).

Gunakan data-data pengamatan di atas untuk memperoleh model linear dari model eksponensial yang diberikan. Spesifikasikan parameter model apa yang direpresentasikan oleh komponen pertama dan kedua dari vektor solusi. Tujuan eksperimen ini adalah menilai model eksponensial yang diusulkan pada soal.

Ketentuan Program

1. Anda dilarang menggunakan library NumPy, SymPy, atau library numerik lainnya.
2. Seluruh kode harus dapat dijalankan di Python 3 tanpa error dan disertai dokumentasi singkat.

Tugas Anda

(20 poin) Tugas Anda untuk kedua soal di atas adalah sebagai berikut:

1\. Lengkapi kode Python yang telah diberikan untuk menyelesaikan penyelesaian kuadrat terkecil dengan:
   - Konversikan model pada soal ke dalam bentuk linear dan tentukan makna dari komponen-komponen vektor solusi.
   - Bentuk sistem normal dan jelaskan bagaimana cara memastikan bahwa sistem tersebut memiliki solusi tunggal.
   - Implementasikan eliminasi Gauss untuk menyelesaikan sistem normal tersebut.
   - Laporkan hasil estimasi parameter (a) dan (c), lalu nilai kecocokan model menggunakan residual dan MSE.
   - Visualisasikan data dan kurva model, serta gunakan model untuk memprediksi konsumsi listrik saat total jam pemakaian komputer adalah 10 jam.
2\. Menjawab pertanyaan singkat yang tersedia di file .ipynb terkait dengan implementasi.

Kode yang harus anda lengkapi ada pada link berikut ini.

## Hint

Take the natural logarithm of both sides to turn the exponential model into a line in $\ln y$ and $x$. Then the solution vector of the normal equations holds the intercept $\ln c$ and the slope $a$.

## Solution

**Linearizing the model.** Applying $\ln$ to both sides of $y = ce^{ax}$ gives

$$\ln y = \ln c + ax.$$

With $z = \ln y$, $b_0 = \ln c$, and $b_1 = a$ this is the line $z = b_0 + b_1x$. The solution vector is $\begin{pmatrix} b_0 \\ b_1 \end{pmatrix}$, so its first component is $\ln c$ (the intercept of the line) and its second component is $a$ (the slope, that is, the exponential growth rate of the electricity consumption per hour of computer use).

**Normal equations.** For the six data points $x = 3, 4, 5, 6, 8, 9$ and $z = \ln y$:

$$\sum x_i = 35, \quad \sum x_i^2 = 231, \quad \sum z_i = 17.5731, \quad \sum x_iz_i = 105.3922.$$

The design matrix is $X = \begin{bmatrix} 1 & x_1 \\ \vdots & \vdots \\ 1 & x_6 \end{bmatrix}$, and $X^TX = \begin{bmatrix} 6 & 35 \\ 35 & 231 \end{bmatrix}$, $X^Tz = \begin{bmatrix} 17.5731 \\ 105.3922 \end{bmatrix}$. The normal equations are

$$\begin{bmatrix} 6 & 35 \\ 35 & 231 \end{bmatrix} \begin{bmatrix} b_0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 17.5731 \\ 105.3922 \end{bmatrix}.$$

The system has a unique solution because $\det(X^TX) = 6 \cdot 231 - 35^2 = 161 \neq 0$, which happens exactly because the $x_i$ are not all equal and there are more than two distinct data points.

**Gauss elimination.** Eliminate the first entry of the second row with $R_2 \leftarrow R_2 - \frac{35}{6}R_1$:

$$\begin{bmatrix} 6 & 35 \\ 0 & \frac{161}{6} \end{bmatrix} \begin{bmatrix} b_0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 17.5731 \\ 2.8825 \end{bmatrix}.$$

Back substitution gives $b_1 = a = \frac{6 \cdot 2.8825}{161} \approx 0.1074$ and $b_0 = \frac{17.5731 - 35 \cdot 0.1074}{6} \approx 2.3022$. Then $c = e^{b_0} \approx 9.9964$.

**Model and fit.** The fitted model is

$$\hat{y} = 9.9964\, e^{0.1074x}.$$

| $x$ | $y$ | $\hat{y}$ | residual $y - \hat{y}$ | residual$^2$ |
| --- | --- | --- | --- | --- |
| 3 | 13.8 | 13.7976 | 0.0024 | 0.0000 |
| 4 | 15.3 | 15.3622 | -0.0622 | 0.0039 |
| 5 | 17.2 | 17.1044 | 0.0956 | 0.0091 |
| 6 | 19.0 | 19.0440 | -0.0440 | 0.0019 |
| 8 | 23.7 | 23.6082 | 0.0918 | 0.0084 |
| 9 | 26.2 | 26.2855 | -0.0855 | 0.0073 |

$$\mathrm{MSE} = \frac{1}{6}\sum_{i=1}^{6} (y_i - \hat{y}_i)^2 \approx 0.0051.$$

The residuals are small and alternate in sign, with no clear pattern, and the MSE is close to zero, so the exponential model describes the data well. The estimate is $a \approx 0.1074$ and $c \approx 9.9964$.

**Prediction at 10 hours.**

$$\hat{y}(10) = 9.9964\, e^{0.1074 \cdot 10} \approx 29.2663 \text{ kWh}.$$

**Implementation.** The following standalone Python 3 code solves the normal equations by Gaussian elimination, without NumPy or SymPy.

```python
import math

xs = [3, 4, 5, 6, 8, 9]
ys = [13.8, 15.3, 17.2, 19.0, 23.7, 26.2]
zs = [math.log(y) for y in ys]

n = len(xs)
sx = sum(xs)
sxx = sum(x * x for x in xs)
sz = sum(zs)
sxz = sum(x * z for x, z in zip(xs, zs))

# Normal equations for z = b0 + b1 x: [[n, sx], [sx, sxx]] [b0, b1]^T = [sz, sxz]^T
M = [[n, sx, sz], [sx, sxx, sxz]]

# Gauss elimination with partial pivoting
for col in range(2):
    pivot = max(range(col, 2), key=lambda r: abs(M[r][col]))
    M[col], M[pivot] = M[pivot], M[col]
    for row in range(col + 1, 2):
        factor = M[row][col] / M[col][col]
        for k in range(col, 3):
            M[row][k] -= factor * M[col][k]

b1 = M[1][2] / M[1][1]
b0 = (M[0][2] - M[0][1] * b1) / M[0][0]
a, c = b1, math.exp(b0)
print("a =", round(a, 4), "c =", round(c, 4))

residuals = [y - c * math.exp(a * x) for x, y in zip(xs, ys)]
mse = sum(r * r for r in residuals) / n
print("MSE =", round(mse, 4))
print("prediction at 10 =", round(c * math.exp(10 * a), 4))
```
